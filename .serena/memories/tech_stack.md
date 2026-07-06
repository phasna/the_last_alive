## Client (`client/`)
React 19 + Vite 6 + Tailwind 4 (via `@tailwindcss/vite`, no separate config file needed)
+ Framer Motion + socket.io-client. ESM (`"type": "module"`). No TypeScript, no test runner configured.

## Server (`server/`)
Node ESM (`"type": "module"`), Express 4, Socket.io 4, mysql2, dotenv, cors. No TypeScript,
no test runner configured. Entry: `server/src/index.js` (bootstrap) → `server/src/app.js`
(Express app) with `network.js` helper (LAN host detection for `dev:host`).

## Unrelated sibling projects in same repo root
- `exercice-typescript/`: TypeScript + its own tsconfig/nodemon/sqlite — independent coursework, not part of the game stack.
- `Backend/`: plain CommonJS Express 5 scratch app — independent, not part of the game stack.
