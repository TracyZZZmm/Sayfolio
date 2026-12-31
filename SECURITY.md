# Security policy

Please reproduce reports on the current main branch when safe. There is no published maintenance schedule for older snapshots.

## Report privately

Use [Report a vulnerability](https://github.com/TracyZZZmm/Sayfolio/security/advisories/new) if available. If unavailable, open an issue asking only for a private security contact. Wait for a private channel before sharing details.

Include the affected commit, browser, impact and minimal steps using invented data. Omit real records, credentials, recordings and storage dumps. If a credential was published, revoke or rotate it promptly and notify the maintainer privately.

## Protect your practice data

- Use a separate browser profile on shared devices. The app stores records under `sfPublicV1` and the language under `sfPublicLanguage`. People using the same profile and scripts on the same origin may access these records.
- Use fictional projects and anonymise pasted text. Choose typing if audio must stay private. Browser speech recognition may use remote services.
- To erase local records, clear site data for the exact origin in browser settings. This can remove other data on that origin. There is no built-in server backup.
- Serve only `dist/` on a dedicated origin. Use HTTPS for a hosted instance. Keep the local development server on loopback.
