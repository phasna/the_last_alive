## Project: Last One Alive ("The last survive")

Real-time multiplayer survival mini-game arena. Monorepo with two active halves:

- `client/` — React app, see `mem:client/core`.
- `server/` — Express + Socket.io + MySQL backend, see `mem:server/core`.

Root `package.json` only orchestrates dev/install/build across `client/` and `server/`
(concurrently). No root source code.

## Non-obvious dirs (do not confuse with `server/`)

- `Backend/` — untracked, unrelated scratch Express app (CommonJS, `app.js`, port 3000,
  single "/" route). Not wired into the game; not referenced by root package.json. Likely
  a separate exercise dropped into the repo root. Don't assume game backend work belongs
  here — real backend is `server/`.
- `exercice-typescript/` — standalone TS coursework project with its own nested `.git`
  (not a submodule; parent repo tracks its files as plain blobs). Unrelated to the game.
- `scripts/` (root) — `gen-quiz.mjs` + `quiz-pool-*.mjs` generate/hold quiz question data
  consumed by `server`'s DB seed (see `mem:server/core`), not run automatically.

## Invariants

- Two independent Node package roots (`client/`, `server/`) plus root — always
  `npm install --prefix <dir>` or use root's `install:all`.
- `server/.env` is gitignored; `server/.env.example` is the template (MySQL creds + PORT).
