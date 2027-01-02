# Sayfolio project status

Updated 2027-01-02. Development branch `feature/engineering-restructure` starts from PR #3 at `0177820`. The verified GitHub `main` baseline is `576159c`. Production deployment is pending maintainer review.

## Engineering handoff

- `src/` contains application scripts, `content/` contains question and vocabulary sources, `assets/` contains CSS and SVG, and `public/` owns the HTML entry point.
- `npm ci` installs locked development dependencies. `npm start` builds and serves the public site on localhost. `npm run release:check` runs syntax, Node, artifact and Chromium checks after Chromium is installed.
- The allowlisted public build emits 17 files in ignored `dist/`. All files except `onboard.js` match PR #3 byte for byte. `onboard.js` matches the existing local import fix for outdated reads, file replacement and dialog cleanup.
- The 336 practice prompts, 504 vocabulary entries, 50 interview prompts, eight story cards and Corporate Chaos stay in the application. File URLs, script order, question IDs and browser storage keys remain compatible on the same origin.
- Private material stays outside the checkout. The public app starts with a blank profile. Use fictional data in tests and review staged changes and distribution rights before publishing.

## Verified locally

- Syntax check passed for 21 scripts. Seven Node tests passed, including build inventory, privacy rules, import races and five Corporate Chaos simulations.
- Three headless Chromium regressions passed against the built site via local HTTP. They exercise native file import and cleanup, mobile-sized typing and language switching with persisted progress, and Corporate Chaos results saved to speaking history.
- The privacy scan passed for the 17-file public artifact. The build references and bytes were checked against the public source allowlist.

- PR #4 exposed a browser setup failure on the Ubuntu 26.04 hosted image. Verification and publishing now target Ubuntu 24.04, supported by the locked Playwright version.

## Before publishing

- Review content distribution rights. Coverage links refer to topics or indexed entries. Progress measures attempted questions and review marks, and estimates use fixed per-question times.
- Have a maintainer review and merge the PR. The workflow verifies PRs and publishes to GitHub Pages only when manually run from `main`. See [README.md](README.md) for the setup and smoke checks.
- Physical-device microphone and online speech-provider paths were outside the browser runs. The production Pages deploy and post-deployment checks are pending. A hostname change creates a separate browser storage origin.
