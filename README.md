# CAPTAIN AMERICA: SENTINEL

A full-scale 3D WebGL open-world Captain America sandbox built on [AEGIS](https://github.com/Mnilax/aegis) (`aegis.mnimiy.com`) — featuring a destructible city, harbor, Meridian skyport, Northstar Pier rides, Invasion campaign, City Patrol, Gate Run, dynamic lighting & weather, 27 Captain America suits with matching Vibranium shields, and an all-new Captain America power kit. *(Unofficial fan modification — not affiliated with or endorsed by Marvel or Mnilax.)*

## Play Online

**[Play Live on GitHub Pages](https://agampratapsi-blip.github.io/captain-america-sentinel/)**

## Captain America Powers & Controls

| Input | Power / Action |
|---|---|
| **`LMB`** | **Vibranium Shield Throw** — Launches Cap's domed 3D Vibranium shield; auto-ricochets up to 5 targets/walls and curves back to his hand. Tap again mid-flight to recall. |
| **`RMB`** | **Shield Deflect Arc** — Snaps the shield forward with a glowing cobalt-white energy arc to block/deflect incoming fire and fire a focused concussion pulse. |
| **`1`** | **Worthy Call (Mjolnir Lightning Strike)** — Summons 3D enchanted Mjolnir and blasts the target with sky-to-ground chain lightning. |
| **`2`** | **Ricochet Barrage** — Hurls 3 red-white-blue phantom Vibranium discs that bounce between hostiles and walls. |
| **`3`** (hold) | **Vibranium Resonance Stream** — Channels kinetic cobalt-crimson energy forward to strip armor, move cars, and carve facades. |
| **`4`** | **Sentinel Vortex** — 360° dual cobalt/crimson Shield Cyclone sweep. |
| **`5`** | **Star Fortress** — Deploys a 4-charge red-white-blue Vibranium dome (3.6 s); each absorbed hit restores 25% boost energy. |
| **`6`** (hold) | **S.H.I.E.L.D. Grapple Cable** — Latches onto any building within 165 m and slings you across the skyline. |
| **`Q` / `X` / `E` (air)** | **Liberty Quake** shockwave / **Kinetic Shatter** overload / **Meteor Shield Drop** |
| **`J` / `K` / `L` / `T` / `Tab`** | Shield martial combo / Shield Guard & Parry / Acrobat Dodge / Lift & Hurl Cars / Target Focus |
| **`WASD` / `Space` / `C` / `Shift`** | Move / Lift off & climb / Descend & land / Sprint & boost (`F` toggles flight) |
| **`G` / `7` / `Home` / `H` / `N` / `O`** | Hangar (27 suits) & Pier / Meridian Skyport / Tower Recall / Controls & Powers Manual / Day-Sunset / Weather |

## Local Development

```sh
npm ci --ignore-scripts --include=dev
npm run build
npm start
```

Production builds output self-contained `dist/SENTINEL.html` and copy it directly to root `index.html` (served by GitHub Pages).

## Modifications vs. Upstream AEGIS

- Added `src/cap-shield.js`: procedural PBR 3D domed Vibranium Shield (with concentric metallic bands, raised 3D star, leather rear forearm straps, and 27 per-suit palettes), 3D chest star emblem, helmet wings & forehead `A` crest, leather chest harness & utility belt pouches, enchanted 3D Mjolnir, multi-ricochet shield throw & recall physics, triple phantom disc barrage, sky-to-ground lightning call, energy deflect arc, and Web Audio Vibranium SFX synth.
- Replaced all 27 suit names, color palettes, and hardware tips in `src/suits.js` with Captain America tactical variants (First Avenger, Stealth Strike, Endgame Worthy, Nomad Tactical, U.S. Agent, Hydra Stomper, Red Guardian, Winter Strike, Golden Age 1943, Wakanda Prism, etc.).
- Rethemed `src/modules22.js`, `src/specials.js`, `src/effects.js`, `src/pilot-actions.js`, `src/hangar.js`, `src/index.html`, `src/style.css`, `src/manual.js`, and added `src/sentinel.svg` wordmark & star-shield emblem/favicon.

## Credits

This project modifies and distributes code and assets under the [AEGIS Attribution License 1.0](LICENSE):

**[AEGIS](https://github.com/Mnilax/aegis) by [Mnilax](https://x.com/mnilax)**

```text
AEGIS by Mnilax
https://github.com/Mnilax/aegis
https://x.com/mnilax
```

See [CREDITS.md](CREDITS.md) for third-party licenses (Three.js, SL UI Library, Oxanium & Barlow Condensed fonts, Poly Haven CC0 maps, and CC0 audio recordings).
