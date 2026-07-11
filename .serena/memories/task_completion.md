No linter, formatter, or test runner is configured anywhere in this repo (root, `client/`, `server/`).
Treat a change as done when: the relevant `npm run dev` (or `dev:server`/`dev:client`) starts cleanly
and the touched flow is manually exercised in the browser (client) or via the Socket.io/API surface
(server). `npm run db:status` is the closest thing to a smoke check for DB-touching changes.
