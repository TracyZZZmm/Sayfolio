# Contributing to Sayfolio

Please start with a small, reproducible issue. Include the browser, language, steps, expected result and actual result. Use [private reporting](SECURITY.md) for security concerns. While licensing is pending, discuss proposed contributions before sending code or content.

## Make a focused change

1. Branch from the latest main. Follow the [local setup](README.md#try-it-locally).
2. Edit the static sources in `dist/` directly. Keep script order in `index.html`. The app uses shared browser globals.
3. Check both languages. Preserve saved practice IDs when editing lessons. Include a migration plan for storage changes.
4. Run `node --test` with Node.js 22 or 24. This runs the repository checks and the original simulation in `validate.cjs`. For the simulation alone use `node validate.cjs`.
5. Test in an empty browser profile. Try keyboard navigation, narrow screens and typed input with microphone access denied. Reload to check progress.
6. In the pull request describe the user-visible change, tests, privacy impact and sources. Attach only synthetic examples. Confirm you have authority to share your changes and identify any restrictions.

## Browser checks

[Sayfolio checks](.github/workflows/checks.yml) runs on pushes and pull requests. It opens a fresh Chrome session, checks language switching across reload, tests a correction and returns to Chinese. Download the guest-screens artifact within seven days. Inspect home.png and grammar.png for private details before refreshing the README images.

Keep personal exports, employer data, credentials, books and scans out of Git. For new material record the author, source, permission, scope and required notices. If unclear, leave it out and raise a provenance question. Never attach a private permission agreement to a public issue.
