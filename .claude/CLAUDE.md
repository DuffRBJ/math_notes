# Edit restrictions (in effect since 2026-12-28, until the user lifts them)

- In this project (`/home/duff/math`), do not create, edit, move, rename, or delete anything outside `.claude/`. This includes shell commands, scripts, builds, and git operations.
- Writing inside `.claude/`, in `/tmp`, and in the user's home directory outside this project is allowed.
- Reading files elsewhere is fine.
- If a task needs a change to other project files, propose it in the reply or draft it inside `.claude/`.
- `.claude/hooks/guard.py` enforces this. Only the user changes the guard, `.claude/settings*.json`, or `~/.claude/settings.json`; do not work around it.
- Launching a browser is allowed, only through Windows Explorer or Chrome, and only to open an `.html` file in `.claude/` or a web address. Use the exact command form that `guard.py` accepts; launch no other Windows program.
