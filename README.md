# PawSignals · Signal Sprint — Build 01

Original, offline, 45-second pet-clue arcade prototype, derived from local Build 00. **Not submitted to Cloud9 or Starfield.**

## Play

Run `node serve.cjs` from this folder in Windows PowerShell, then open http://localhost:8000. The included server serves `.mjs` as JavaScript so browser module loading works consistently. A static host such as GitHub Pages also works. Click Start Game. Use keys 1,2,3 or tap Feed/Guide Home/Give Rest. P or Pause pauses; changing tabs pauses automatically. The leaderboard is local browser storage only.

## Changes from Build 00

- Explicit pause/resume, keyboard P, and automatic pause on tab hide.
- Wall-clock monotonic countdown reconciles long timer delays instead of assuming `setInterval` always runs on time.
- Accessible visible pause controls and dialog labeling.
- Additional pure-logic unit tests for pause safety.

## Test

`node --test engine.test.mjs`
`node --check main.mjs`
`node --check engine.mjs`

For a quick local server smoke check, verify that `http://localhost:8000/main.mjs` returns `Content-Type: text/javascript`.

## Event-specific gaps

**Cloud9 / JetBrains:** need an actual JetBrains IDE development record, published public repository, hosted playable demo, real browser/mobile checks, a video and Devpost confirmation. Do not claim this standalone artifact proves JetBrains usage.

**Starfield AI Game:** this is **deterministic gameplay only**, no AI or LLM provider is integrated. It cannot meet an AI-game requirement yet. Create a materially distinct, original AI-driven game and verify organizer reuse rules and live model calls.

## Security and boundaries

No backend, data collection, external API, model, real customer records, or veterinary advice. Do not claim clinical inference. `localStorage` is only a convenience leaderboard and is not tamper-resistant.
