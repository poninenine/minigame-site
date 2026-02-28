# Neon Riot Arcade

Retro punk game hub built with Next.js (App Router + TypeScript).

## Route Map

- `/`: Intro hero + game gallery
- `/games/[slug]`: Individual game route shell (prototype/coming soon states now)

## Current Game Catalog

- `snake`
- `pong`
- `breakout`
- `tic-tac-toe`

## Implementation Status

- [x] Session 1 foundation: project scaffold, design system, landing page skeleton
- [x] Shared game route shell and central game catalog
- [x] Session 2: first fully playable game (`tic-tac-toe`)
- [ ] Session 3: playable `snake`
- [ ] Session 4: playable `pong`
- [ ] Session 5: playable `breakout` + final polish

## Local Development

```bash
npm install
npm run dev
```

If package installation is blocked in your environment, copy a local `node_modules`
from another Next.js project with matching versions or install once network access
is available.
