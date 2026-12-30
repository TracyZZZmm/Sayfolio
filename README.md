# Sayfolio

Practise a work conversation in English before you have it. Rehearse a project update, prepare for an interview or respond to a difficult message in **Corporate Chaos**. Switch between English and Chinese for guidance.

![Guest dashboard with daily practice, learning progress and quick tools](home.png)

## Try it locally

From the repository root, run this with Python 3.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [Sayfolio](http://127.0.0.1:8080/). The static app needs no account, API key, build step or package install. Only `dist/` contains the web app. Review [content rights](AUDIT.md) before redistribution.

1. Choose **Quick** for a short practice session. Type your answer or use speech where available.
2. Open **Grammar only**. Try “She have a meeting.” The local rules suggest “She has a meeting.” Review suggestions before using them.
3. Try **Corporate Chaos** to practise a reply under pressure. Save useful phrases to revisit later.

<details>
<summary>See the grammar checker</summary>

![Grammar only correcting subject–verb agreement in a fictional example](grammar.png)

</details>

## What progress means

The dashboard tracks 336 practice prompts, including 200 grammar and preposition exercises. Both mastered and review items count as attempted. The vocabulary review has a separate count. Content Coverage shows links to topics and indexes. It cannot measure mastery or verify source permissions.

## Privacy and development

Browser storage holds profile data, drafts, notes and progress for this origin. Clearing site data removes local records. Use fictional examples. Dictation may send audio to a browser provider. See [Security](SECURITY.md).

Run `node --test` with Node.js 22 or 24 from the repository root. See [Contributing](CONTRIBUTING.md) for browser checks and [Roadmap](ROADMAP.md) for priorities.

## License status

No open-source license has been granted here. Permission to reuse code, learning material, artwork and branding is under separate review. See the [audit](AUDIT.md).
