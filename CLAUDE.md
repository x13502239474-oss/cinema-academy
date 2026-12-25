# Project Rules

Run `bash scripts/check.sh` to verify changes. CI runs the exact same script on every PR.

## What you cannot see from the code

- This PWA is designed for GitHub Pages subdirectory hosting (`/<repo-name>/`), using `HashRouter` and relative `VITE_BASE_PATH="./"` by default. Never introduce root-absolute `/assets/...` or `/icons/...` URLs.
- All personal watch records, favorites, notes, and course progress live solely in browser `IndexedDB` (`cinema-academy-db`, `schemaVersion: 1`). Keep storage and JSON backup schemas backwards-compatible because there is no server backend.
- Do not modify `scripts/check.sh`, `.claude/hooks/`, `.claude/settings.json`, or `tests/acceptance/` to bypass a failing check; stop and report the root cause instead.
- All editorial film data must remain original Chinese teaching copy with verifiable references — never fabricate box-office numbers, ratings, quotes, or unauthorized watch links.
