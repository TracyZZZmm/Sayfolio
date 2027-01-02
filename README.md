# Sayfolio

Bilingual workplace English practice for meetings, interviews and project presentations, including Corporate Chaos.

## Local development

Use Node.js 22 or newer and npm.

```sh
npm ci
npm start
```

Open [the local app](http://127.0.0.1:8080). Set `PORT` to use a different local port. Run `npm start` again after editing to rebuild and serve the latest files.

| Path | Purpose |
| --- | --- |
| `src/` | Application behavior and bilingual UI |
| `content/` | Practice material, vocabulary and interview content |
| `assets/` | Stylesheets and artwork |
| `public/` | HTML entry point and static publishing files |
| `scripts/` | Build, preview, syntax and public artifact checks |
| `tests/` | Node and Chromium regression tests |
| `dist/` | Generated public site |

Edit the source folders and run `npm run build` to regenerate the site. Keep script order in `public/index.html` and add new public files explicitly to the allowlist in `scripts/files.mjs`.

## Verify a release

```sh
npx playwright install chromium
npm run release:check
```

Run `npm run check`, `npm test`, `npm run test:browser`, or `npm run privacy` individually when diagnosing a failure. The privacy check compares the built site to the scanned public source files. Review every staged file and its contents before pushing. Pattern checks supplement human review for private data and content rights.

Keep personal material and private builds outside this checkout. Use a separate browser profile or origin for personal practice. Progress, language and drafts use browser storage, tied to the origin and browser profile. A new hostname starts with its own progress. Browser speech recognition may use the browser provider's service.

## Publish the public site

1. Review the content distribution rights, staged changes and passing CI. Have a maintainer merge the reviewed PR.
2. On GitHub, open **Settings → Pages → Build and deployment**, then select **GitHub Actions** as the source. Restrict the `github-pages` environment to the default branch if managing its deployment rules.
3. Open **Actions → Publish public Sayfolio → Run workflow**, select `main`, and run it. The job runs the release checks and publishes only `dist/`.
4. Open the URL shown in the deployment job. Verify the blank profile, progress dashboard, language toggle and Corporate Chaos. If the public site already uses a different hosting service, keep that origin for continuity and upload only the checked `dist/` to the public site.

[GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
