Express 4 + Socket.io 4 + MySQL2 backend, ESM. Entry `src/index.js` → `src/app.js` (`createApp()` factory) + `src/socket/index.js` (socket wiring). LAN-host detection in `src/network.js` (used by `dev:host`).

## Layers (strict one-way flow)
`routes/*.routes.js` → `controllers/*.controller.js` → `services/*.service.js` and/or
`repositories/*.repository.js` → `db/*.js` (mysql2 pool, schema, seed, cache).
Routes only wire HTTP verbs to controller fns; controllers hold no SQL; SQL lives only in
`repositories/`. `db/cache.js` provides an in-process cache layer sitting in front of repos.

## Realtime game logic (separate from REST)
`game/Room.js` (class, per-room state incl. lives/timers constants) + `game/GameManager.js`
(room registry) + `game/events.js` (event name constants) + `game/minigames/index.js`
(minigame registry/dispatch). Wired to Socket.io via `socket/game.socket.js`. This side does
not go through `services/`/`repositories/` — it holds in-memory state, not DB-backed.

## Data
Quiz questions/categories/memory-sequences/fake-answer-prompts are seeded into MySQL from
`server/src/data/*.js` + `server/scripts/seed-database.mjs` (see `mem:suggested_commands`
for `db:seed`); `server/sql/schema.sql` is the manual reference schema.

## Naming convention
One responsibility per file, suffix encodes layer: `*.routes.js`, `*.controller.js`,
`*.service.js`, `*.repository.js`, `*.socket.js`. Game engine classes are PascalCase files
without suffix (`Room.js`, `GameManager.js`).
