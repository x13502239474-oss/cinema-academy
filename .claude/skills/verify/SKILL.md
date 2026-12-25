---
name: verify
description: Run and verify Cinema Academy PWA from a fresh state like a real user before opening a PR.
---

# Verify

Run these steps after any non-trivial change and include the actual command output in your summary:

1. Run the deterministic verification entrypoint:
   ```bash
   bash scripts/check.sh
   ```
2. Preview the built PWA locally without a GUI:
   ```bash
   npx vite preview --host 127.0.0.1 --port 4173
   ```
3. Verify the real rendered entry and one empty/invalid state path:
   - Fetch `http://127.0.0.1:4173/` and confirm HTTP 200 with `<title>Cinema Academy｜世界电影史</title>`.
   - Verify `manifest.webmanifest` and `sw.js` return HTTP 200.
   - Check in a browser (or headless Chromium) that there are zero console errors, navigation works across `/#/history`, `/#/movements`, `/#/countries`, `/#/works`, `/#/korea`, `/#/library`, and an invalid search query displays a graceful empty state.
4. Stop the preview server cleanly and report exact observed output.
