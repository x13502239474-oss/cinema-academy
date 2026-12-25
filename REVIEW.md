# Review instructions

Failure in this repo means a broken GitHub Pages subpath (`/repo/` assets 404 or blank page), lost local IndexedDB user data or incompatible JSON export/import schema, broken PWA `manifest.webmanifest` / `sw.js`, dangling entity cross-references (`workId`/`directorId`/`movementId`), or weakened verification checks. Those are always Important.

- Every claim about behavior must cite a `file:line` reference as evidence.
- If a bug is part of a repeated pattern, call out the pattern so every instance gets fixed.
- When Vite config, `manifest.webmanifest`, `sw.js`, or asset URLs change, verify that relative subpath hosting (`./`) still resolves all assets and icons.
- Skip lockfiles, generated build outputs, and anything `scripts/check.sh` / CI already verifies.
- Style and naming suggestions are a Nit. Report at most 5 Nits per review.
