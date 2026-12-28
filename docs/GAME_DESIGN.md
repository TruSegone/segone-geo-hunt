# Game Design — GEO HUNT MVP

## Core loop

Discover nearby energy cores → move towards a target → enter its collection radius → collect → earn XP → repeat.

## First collectible

- Name: Energy Orb
- Rarity: Common
- Prototype reward: 10 XP
- Production reward: server-configured
- Visual: cyan emissive icosahedron, purple wireframe shell, rotating halo and particle sparkles.

## MVP progression

- Player level and XP display.
- Collection history.
- Daily missions and leaderboard are planned after the first GPS/backend milestone.

## Prototype controls

- Orbit: drag the 3D scene.
- Use My GPS: request browser location.
- Simulate: use fixed demo coordinates.
- Collect Energy Core: simulate one collection and add 10 local XP.
- Scan for Next Core: reset the local demo collectible.

## Safety

Do not require players to interact while driving. Do not spawn objects in private or restricted locations. Never expose other players' exact coordinates.
