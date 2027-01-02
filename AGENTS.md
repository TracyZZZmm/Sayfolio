# Sayfolio repository instructions

## Start every new chat or resumed task

1. Read PROJECT_STATUS.md first, then inspect the relevant code and tests before planning or editing. Check the actual branch, HEAD, working tree and relevant upstream changes. With remote-only access, verify the target ref and commit on GitHub.
2. Reconcile any mismatch with the code. Preserve unrelated work. Do not assume a local copy, GitHub main and the deployed sites are identical.

## Keep the handoff current

- Update PROJECT_STATUS.md whenever a development task finishes, including work left uncommitted. Include a meaningful status update in every code commit, preferably in the same commit. Check the staged changes before committing.
- Record the working branch, completed work, design decisions, checks run and their results, remaining risks and next action. Mark unfinished, unverified, merged and deployed work accurately. Use a prior verified SHA or PR as a baseline, never a placeholder for the commit being created.
- Carry the update through review and merge. Refresh the branch and release state after a merge or deployment. A status-only commit does not require another status commit. Keep the file concise and replace obsolete notes.
- If the repository cannot be updated, state what remains unsynced. Do not claim a push or deployment without verification.

## Project boundaries

- Use feature branches and review before merging unless the user explicitly directs otherwise. Keep Corporate Chaos inside Sayfolio. Keep the public app separate from personal data and other projects.
- Never record credentials, tokens, private URLs, real personal profiles, employer or client details, user answers, audio, or raw logs in project notes. Use fictional examples in tests and documentation.
- Preserve bilingual UI, user input and existing progress identifiers. Run relevant checks and report anything untested.

## Blocker recovery

- Diagnose failures, try safe alternatives, verify the result and resume the original task. If user action is essential, give exact steps and a clear next action. Never claim unrun tests or successful writes. Use PR-only delivery unless explicitly authorized to merge.

## Development and release

- Edit `src/`, `content/`, `assets/` and `public/`. Build with `npm run build`. Keep the public file allowlist and script load order current. Treat `dist/` as generated output.
- Run `npm ci`, install the Playwright Chromium browser, then run `npm run release:check`. Record the results and any coverage gaps in the handoff.
- Keep private copies, profiles and source material outside the checkout. Review the staged diff for secrets, personal details and content rights before committing. Publish the checked public artifact by manually running the Pages workflow from `main` after maintainer review.
