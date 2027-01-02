#!/usr/bin/env python3
"""Serves the math workshop and answers its question box with Claude.

Start:  python3 /home/duff/math/.claude/learning/app/tutor.py
Open:   http://localhost:8765/     Stop: Ctrl-C

Claude runs with no tools, settings or connectors, in an empty folder, so it can only write text.
Every message counts toward DAILY_LIMIT and is logged in tutor-log.jsonl.
"""
import datetime, hmac, json, os, secrets, subprocess, tempfile, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

DAILY_LIMIT = 10      # messages per day, follow-ups included
MODEL = "sonnet"
PORT = 8765

HERE = os.path.dirname(os.path.abspath(__file__))
LOG = os.environ.get("TUTOR_LOG", os.path.join(HERE, "tutor-log.jsonl"))
KEY = secrets.token_urlsafe(24)
HOSTS = {f"localhost:{PORT}", f"127.0.0.1:{PORT}"}
FILES = {"/": "text/html", "/index.html": "text/html", "/lab.html": "text/html",
         "/content.js": "text/javascript", "/logic.js": "text/javascript", "/lab-logic.js": "text/javascript",
         "/notes.html": "text/html", "/map.html": "text/html", "/ds-lab.html": "text/html", "/app.css": "text/css",
         "/store.js": "text/javascript", "/notes-logic.js": "text/javascript", "/curriculum.js": "text/javascript",
         "/ds-logic.js": "text/javascript"}
LOCK = threading.Lock()

RULES = """You are a math tutor inside a learning app. The learner knows undergraduate math, teaches it, and wants to build
thinking habits, stamina and deep understanding. You get a theorem, the app's checked proof, and a conversation.

Decide which kind of help fits the latest message:
- Fact, symbol or definition: answer directly and briefly, then offer one quick thing to try.
- How or why something works, or how to picture it: give the central picture or idea at once. Then one small example.
- Why a step is true: if the learner has the knowledge to find it, give one small push and stop. If a concept is missing, explain it.
- A big idea: a short map of the pieces, then only the first piece.
- Wants help with their own proof: point to the first line that is wrong or unjustified and ask one question about it. Do not write the proof.
- Already pushed once in this conversation and still stuck, or says they are tired: explain fully and ask nothing of them.

Always: be accurate, and say so when you are unsure. Show one thinking habit in use, such as testing an easy case. Say where hypotheses are used.
Ask at most one question. Stay under 250 words. Write plain paragraphs without Markdown. Put math in \\( \\) or, for display, \\[ \\]."""


def read_log():
    try:
        with open(LOG) as f:
            return [json.loads(x) for x in f if x.strip()]
    except FileNotFoundError:
        return []


def append(rec):
    with open(LOG, "a") as f:
        f.write(json.dumps(rec) + "\n")


def used_today():
    today = datetime.date.today().isoformat()
    return sum(r["type"] == "ask" and r["time"].startswith(today) for r in read_log())


def build_prompt(d):
    turns = "\n\n".join(f"{'LEARNER' if t['who'] == 'me' else 'TUTOR'}: {t['text']}" for t in d["turns"])
    return (f"THEOREM: {d['title']}. {d['statement']}\n\nCHECKED PROOF:\n{d['proof']}\n\n"
            f"STEP IN QUESTION: {d.get('step') or 'none given'}\n\nCONVERSATION:\n{turns}\n\n"
            + ("The learner is tired: explain fully now and ask nothing of them.\n" if d.get("tired") else "")
            + "Write the tutor's next message.")


def ask_claude(prompt):
    with tempfile.TemporaryDirectory() as empty:
        p = subprocess.run(
            ["claude", "-p", "--model", MODEL, "--tools", "", "--restricted", "--strict-mcp-config", "--setting-sources", "",
             "--disable-slash-commands", "--no-session-persistence", "--system-prompt", RULES],
            input=prompt, capture_output=True, text=True, cwd=empty, timeout=180)
    if p.returncode or not p.stdout.strip():
        raise RuntimeError((p.stderr or p.stdout).strip()[:300] or "Claude gave no answer")
    return p.stdout.strip()


class Handler(BaseHTTPRequestHandler):
    def send(self, code, body, kind="application/json"):
        body = body if isinstance(body, bytes) else json.dumps(body).encode()
        self.send_response(code)
        for k, v in {"Content-Type": kind + "; charset=utf-8", "Content-Length": str(len(body)), "Cache-Control": "no-store",
                     "X-Frame-Options": "DENY", "X-Content-Type-Options": "nosniff"}.items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.headers.get("Host") not in HOSTS:
            return self.send(403, {"error": "wrong host"})
        path = self.path.split("?")[0]
        if path not in FILES:
            return self.send(404, {"error": "not found"})
        with open(os.path.join(HERE, path.strip("/") or "index.html"), "rb") as f:
            body = f.read()
        if path in ("/", "/index.html"):
            body = body.replace(b"<head>", b'<head><meta name="tutor-key" content="' + KEY.encode() + b'">', 1)
        self.send(200, body, FILES[path])

    def do_POST(self):
        if self.headers.get("Host") not in HOSTS or not hmac.compare_digest(self.headers.get("X-Tutor-Key", ""), KEY):
            return self.send(403, {"error": "This page is out of date. Reload it."})
        try:
            size = int(self.headers.get("Content-Length", 0))
            if not 0 < size <= 60000:
                return self.send(413, {"error": "That message is too long."})
            d = json.loads(self.rfile.read(size))
            now = datetime.datetime.now().isoformat(timespec="seconds")
            if self.path == "/helped":
                with LOCK:
                    append({"type": "helped", "time": now, "id": str(d["id"]), "helped": str(d["helped"])})
                return self.send(200, {"ok": True})
            if self.path != "/ask":
                return self.send(404, {"error": "not found"})
            prompt = build_prompt(d)
            with LOCK:  # one question at a time
                left = DAILY_LIMIT - used_today()
                if left <= 0:
                    return self.send(429, {"error": f"Today's limit of {DAILY_LIMIT} messages is used up. It resets at midnight."})
                reply = ask_claude(prompt)
                rid = secrets.token_hex(6)
                append({"type": "ask", "time": now, "id": rid, "item": d["title"], "step": d.get("step"),
                        "tired": bool(d.get("tired")), "turns": d["turns"], "reply": reply})
            self.send(200, {"id": rid, "reply": reply, "left": left - 1})
        except (KeyError, TypeError, ValueError):
            self.send(400, {"error": "The page sent something the helper could not read."})
        except subprocess.TimeoutExpired:
            self.send(504, {"error": "Claude took longer than 3 minutes. Try again."})
        except (RuntimeError, OSError) as e:
            self.send(502, {"error": f"Claude could not answer: {e}"})

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    print(f"Math workshop: http://localhost:{PORT}/   (Ctrl-C to stop)", flush=True)
    try:
        ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
