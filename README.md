# FateFlow

A local-first random decision lab. **v1.1.0**.

Original implementation in plain HTML, CSS and ES modules. No runtime dependencies. No analytics or user accounts.

## Run locally

Serve the project root using any HTTP static server. Open `index.html` in the browser through that server (ES modules require HTTP/S). Example:

```sh
python3 -m http.server 8080
```

## Features

- Eight modes: weighted wheel, reel, cards, N-sided ticket dice, fair two-choice coin, mystery boxes, instant pick, and balanced groups.
- Five randomness sources: Web Crypto, Math.random, reproducible FNV-1a/Mulberry32 seeded sequences, Crypto XOR Math, and drand quicknet.
- Integer rejection sampling; weighted tickets; Fisher–Yates shuffle.
- Editable options and integer weights (1–100), up to 100 entries, presets and batch entry, optional exclusion after a draw and restoration.
- Local storage, dark/light theme, optional synthesized sound, local history with original uint32 values, source metadata and JSON export. Share lists through URL fragments.
- Network beacon requests are made only when drand is selected. The current release does not verify BLS signatures. It derives its sequence from the already-public beacon value plus a local counter, so do not use it for high-stakes randomness. Failures are explicit and no other source is substituted.
- For sharing, the list is contained in the URL fragment. Anyone receiving that link can read its contents.

## Inspiration (feature research only; original implementation)

- https://github.com/DevRuibin/pickly — shared list and multi-mode picker
- https://github.com/Iurika-N-T-R/RandomFlows — custom list decision making
- https://github.com/vitorhugo-dotnet/the_universe_decides — external randomness concept
- https://docs.drand.love/developer/http-api/ — public randomness endpoints
- https://www.w3.org/TR/webcrypto-2/ — system random API

## Versioning

- v1.0.0: initial standalone random wheel, with generic sample options.
- v1.1.0: general-purpose toolkit with eight modes and five random sources.

## Privacy

Default examples contain only generic options. Candidate lists and history stay in browser storage. The drand request fetches a public random beacon and sends no candidate list. Sharing a list intentionally embeds the candidate values in a URL fragment; review it before sharing.

## Test

`npm test` (Node.js 18+).
