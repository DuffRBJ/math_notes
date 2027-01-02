#!/usr/bin/env python3
"""PreToolUse guard: in this project, Claude may only modify the .claude folder.

Writable: this .claude folder, the home directory outside this project, and /tmp.

File tools are checked by resolved path. Shell commands are rewritten to run in
bubblewrap with everything else read-only. The guard's own files stay
read-only so Claude cannot switch it off. Any error blocks the call (exit 2).
"""
import json, os, re, shlex, sys

ROOT = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
PROJECT = os.path.dirname(ROOT)
HOME = os.path.realpath(os.path.expanduser("~"))
TMP = "/tmp"
PROTECTED = [os.path.join(ROOT, p) for p in ("hooks", "settings.json", "settings.local.json")]
# User settings could disable hooks, so they stay read-only too.
PROTECTED.append(os.path.join(HOME, ".claude", "settings.json"))

# The only commands that run outside the sandbox: one browser launch, exactly in
# this form. Full program paths, one single-quoted argument, which must be an
# .html file in this .claude folder or a web address. Explorer can run programs,
# so no other file type is allowed.
BROWSER = re.compile(
    r"(?:/mnt/c/Windows/explorer\.exe"
    r"|'/mnt/c/Program Files(?: \(x86\))?/Google/Chrome/Application/chrome\.exe') "
    r"'(?:\\\\wsl\.localhost\\Ubuntu\\home\\duff\\math\\\.claude(?:\\[A-Za-z0-9_-]+)*\\[A-Za-z0-9_-]+\.html"
    r"|https?://[A-Za-z0-9][A-Za-z0-9./_~%?&=#:+-]*)'")


def inside(path, parent):
    return path == parent or path.startswith(parent + os.sep)


def deny(reason):
    print("Blocked by .claude/hooks/guard.py: " + reason, file=sys.stderr)
    sys.exit(2)


def main():
    data = json.load(sys.stdin)
    tool, args = data["tool_name"], data["tool_input"]

    if tool in ("Write", "Edit", "NotebookEdit"):
        path = args.get("file_path") or args.get("notebook_path")
        if not path:
            deny("no file path given")
        path = os.path.realpath(os.path.join(data.get("cwd") or "/", os.path.expanduser(path)))
        if inside(path, PROJECT) and not inside(path, ROOT):
            deny(f"{path} is in the project but outside {ROOT}")
        if not (inside(path, HOME) or inside(path, TMP)):
            deny(f"{path} is outside {HOME} and {TMP}")
        if any(inside(path, p) for p in PROTECTED):
            deny(f"{path} is part of the guard; only the user may change it")
        return

    if tool in ("Bash", "Monitor"):
        if "command" not in args:
            if tool == "Monitor":
                return
            deny("no command given")
        if tool == "Bash" and BROWSER.fullmatch(args["command"]):
            return
        # /run is hidden so commands can't reach Docker, systemd or Windows interop.
        wrap = ["/usr/bin/bwrap", "--ro-bind", "/", "/", "--dev", "/dev", "--proc", "/proc",
                "--tmpfs", "/run", "--unshare-pid", "--die-with-parent", "--unsetenv", "WSL_INTEROP",
                "--bind", HOME, HOME, "--bind", TMP, TMP,
                "--ro-bind", PROJECT, PROJECT, "--bind", ROOT, ROOT]
        for p in PROTECTED:
            wrap += ["--ro-bind-try", p, p]
        wrap += ["--", "/bin/bash", "-c", args["command"]]
        print(json.dumps({"hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "updatedInput": {**args, "command": shlex.join(wrap)}}}))
        return

    deny(f"{tool} can change project files outside {ROOT}")


try:
    main()
except Exception as e:
    deny(f"guard error: {e!r}")
