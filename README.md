# SEGONE GEO HUNT

**Explore. Discover. Collect.**

A location-based treasure-hunting game prototype for SEGONE ARCADE. The first milestone focuses on a premium 3D collection scene, animated energy orb, responsive game HUD, XP feedback, and simulated/live browser location status.

## Current milestone: 0.1.0

Implemented:
- React + TypeScript + Vite application scaffold
- Three.js via React Three Fiber
- Animated 3D energy orb with emissive materials, orbiting halo, stars and sparkles
- Responsive dark neon interface
- Demo collection interaction (+10 XP)
- Simulated GPS coordinates for repeatable desktop testing
- Browser Geolocation permission flow
- Explicit UI note that collection is currently simulated and not server-validated

Not implemented yet:
- Real map tiles or MapLibre
- Server-side proximity checks
- Supabase authentication/database
- Persistent player profile or XP
- Android/iOS Capacitor packaging
- Production anti-cheat or safe-zone filtering

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run typecheck
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Test GPS

1. Run the app on `localhost` or deploy it over HTTPS.
2. Select **USE MY GPS** and grant location permission.
3. If permission is denied or location is unavailable, the demo switches back to simulated coordinates.
4. Desktop users can use **SIMULATE** for predictable prototype testing.

Browser geolocation generally requires a secure context (HTTPS or localhost).

## Project structure

```text
src/
  components/       # 3D scene and reusable UI components
  hooks/            # Location and gameplay hooks
  App.tsx           # Prototype game HUD and interactions
  main.tsx          # Application entry point
  styles.css        # SEGONE GEO HUNT visual system
  types.ts          # Shared TypeScript types
```

## Engineering principles

- The browser/client is not trusted to award production rewards.
- Live GPS coordinates must not be exposed to other players.
- Collection claims will be validated by a server-side function in a later milestone.
- Location should be requested only after a clear player action.
- Avoid background tracking in the MVP.
- Add safe-zone filtering before enabling public treasure spawning.

## Planned next milestones

1. MapLibre exploration map and collectible markers.
2. GPS watch mode, simulated route and distance/radius calculations.
3. Supabase schema, PostGIS nearby queries and server-authoritative collection.
4. Player accounts, missions, progression and leaderboards.
5. Capacitor Android/iOS builds and physical-device testing.

## Brand

SEGONE ARCADE  
GEO HUNT — Explore. Discover. Collect.


## GPS field test update

The app now uses browser `watchPosition()` only; the simulated coordinate fallback has been removed.

### Run a real-device test
1. Deploy the app to an HTTPS origin (or use localhost on the same device).
2. Open the HTTPS URL on your phone and allow precise location access.
3. Press **START LIVE GPS** and wait for an accuracy reading of 25 metres or better.
4. Press **SET TEST TARGET HERE** to anchor the current GPS position.
5. Walk a safe, short distance away and watch the distance update.
6. Return within 15 metres. The collection button becomes enabled only when the GPS accuracy is 25 metres or better and distance is within 15 metres.

The anchor is a temporary local test target, not a public game collectible. XP is still local to the browser session. Production claims must be validated by a trusted backend.
