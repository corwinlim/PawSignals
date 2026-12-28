# Cloud9 Overclock Arena — Build 02

Original, offline, 45-second esports booth reaction challenge for Cloud9 Category 3. **Not submitted to Cloud9.**

## Play

Run `node serve.cjs` from this folder in Windows PowerShell, then open http://localhost:8000. Drag through blue cores, avoid magenta overload bombs, and press Space or double-click for Overclock Clear when energy reaches 100%. P pauses; changing tabs pauses automatically. The leaderboard is local browser storage only.

## Changes from Build 01

- Drag-segment collision that catches fast pointer movement.
- Blue energy cores, magenta overload bombs, combo scoring and energy meter.
- Overclock Clear power move and S/A/B/C result metrics.
- Responsive canvas playfield with touch, mouse and trackpad input.

## Test

`node --test engine.test.mjs`
`node --check main.mjs`
`node --check engine.mjs`

For a quick local server smoke check, verify that `http://localhost:8000/main.mjs` returns `Content-Type: text/javascript`.

## Event-specific gaps

**Cloud9 / JetBrains:** this Build 02 still needs an actual JetBrains IDE development record, hosted playable demo, video and Devpost confirmation. Do not claim this artifact alone proves JetBrains usage.

**Starfield AI Game:** this is **deterministic gameplay only**, no AI or LLM provider is integrated. It cannot meet an AI-game requirement yet. Create a materially distinct, original AI-driven game and verify organizer reuse rules and live model calls.

## Security and boundaries

No backend, data collection, external API, model, real customer records, or veterinary advice. Do not claim clinical inference. `localStorage` is only a convenience leaderboard and is not tamper-resistant.
