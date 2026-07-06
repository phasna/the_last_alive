React 19 + Vite + Tailwind 4 + Framer Motion, ESM, plain JSX (no TypeScript).

## Structure
- `screens/` — one file per top-level game screen (Home, Lobby, Selector, Gameplay, Winner)
  matching the game flow described in root `mem:core`/README.
- `components/` — feature components flat at top level (e.g. `CombatFeed.jsx`,
  `EventBanner.jsx`, `TrapAnnouncer.jsx`); generic/reusable primitives are split into
  `components/ui/` (e.g. `NeonButton.jsx`, `HeartDisplay.jsx`, `StatCard.jsx`) and page-chrome
  goes in `components/layout/` (`Sidebar.jsx`, `TopBar.jsx`).
- `hooks/` — `useSocket.js` (Socket.io client connection/state) and `useSound.js` (synthetic
  SFX playback) are the shared cross-screen hooks.
- `data/` — static client-side lookup tables (`categories.js`, `avatars.js`), separate from
  server-seeded question data.

## Conventions
- Component files: PascalCase `.jsx`, one component per file, named after the component.
- Realtime state flows through `useSocket.js`; screens/components consume it rather than
  opening their own socket connections.
