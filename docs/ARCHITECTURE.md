# Architecture — GEO HUNT

## Prototype boundary

The current prototype is intentionally client-only. It demonstrates the visual and interaction loop without pretending that collection rewards are secure or GPS validated.

## Planned production architecture

- React: menus, HUD, profile and responsive layout.
- React Three Fiber / Three.js: 3D collectible scene and effects.
- MapLibre GL JS: geographic exploration map.
- Browser Geolocation / Capacitor Geolocation: foreground device position.
- Supabase Auth: player identity.
- PostgreSQL + PostGIS: collectible coordinates and spatial lookup.
- Supabase Edge Functions: authoritative nearby-loot and claim operations.

## Trust boundary

The client may display nearby objects and request a claim. It must not write XP or mark collectibles as collected directly. An Edge Function should validate authentication, current object state, distance, accuracy thresholds, cooldowns, duplicate claims and rate limits, then perform an atomic transaction.

## Location privacy

Do not publish exact player coordinates. Store only what is necessary, restrict access with RLS, avoid background tracking in the MVP, and provide clear permission explanations.
