Run from repo root unless noted.

- `npm run install:all` — installs root + `server` + `client` deps in one shot.
- `npm run dev` — runs client (Vite, :5173) and server (:3001) concurrently.
- `npm run dev:host` — same but bound to LAN IP (for multi-device testing); prints LAN URL to share.
- `npm run dev:server` / `npm run dev:client` — run just one side.
- `npm run build` — builds client only (`vite build`, proxied via `--prefix client`).
- `npm run start` — production start, server only (`--prefix server`).
- `npm run db:seed` — seeds MySQL from `server/scripts/seed-database.mjs` (imports the 323 quiz questions on first run automatically too).
- `npm run db:status` — check DB state (`server/scripts/db-status.mjs`); also viewable live at `http://localhost:3001/api/database` while server runs.
- MySQL must be started manually first (MAMP/XAMPP/Docker/local) and `server/.env` populated from `server/.env.example` before `dev`/`start` will work — server fails without a reachable DB.

No lint/test/typecheck scripts exist in root, `client/`, or `server/` package.json — there is currently no automated check to run after a change in either half.
