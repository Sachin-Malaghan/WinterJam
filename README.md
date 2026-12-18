# Don't Wake the Snow · Frost Vault

![Frost Vault](public/thumbnail.jpg)

A single-player 3D treasure hunt for the RUN.world Snow Surprise jam. Dig out a penguin, pocket an enchanted bell and decide just how much noise a crown is worth.

## Play

Download **[Dont-Wake-the-Snow.html](Dont-Wake-the-Snow.html)** from the repository using **Download raw file** and open it in a recent browser with WebGL 2. This self-contained edition works offline. Sound starts on interaction.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Start or retry | Enter | Play or retry button |
| Run | WASD or arrows | Left stick |
| Dig | E or X | Shovel |
| Jump | Space | Up arrow |
| Dash | Shift | Lightning |
| Choose the safe or risky option | 1 or 2 | Tap a choice |
| Pause or resume | Escape or P | Pause button |
| Sound | M | Sound button on title or pause menu |

Begin by digging next to the glowing question mark. Rescue Pip, find the bell and cross the bridge to the red sled. Ringing the bell adds 500 points and wakes the sleeper. The sled banks your haul, restores three hearts and gives you a retry point for the current run.

Travel down through the Market, the Lake and the Pines. The first discovery in each district grants its seal. The other piles hide a changing mix of prizes, potions, mittens and sleepers. Jump or dash to dodge rolling snowballs. If the wake meter fills while exploring, evade the gremlin for ten seconds.

With all three seals, open the Frost Vault. Cash out or take the crown for another 1,000 points and run past the Christmas tree to the flags. Digging all 18 spots in one expedition adds another 1,000 points. Your best banked score persists when storage is available.

![The bridge chase](screenshots/bridge.jpg)

![Treasure hunting on the frozen lake](screenshots/lake.jpg)

## Build and test

Use Node.js 22 or 24 with npm.

```sh
npm ci
npm test
npm run build
npm run dev
```

The local preview runs at [127.0.0.1:5173](http://127.0.0.1:5173). The build writes a relative-path web bundle to `dist/` and a separate offline HTML file to the repository root. There is no remote asset server.

- `src/snow.cpp` implements the simulation, movement, pursuit, treasures, hazards, and scoring. The 90 Hz simulation exports a shared float buffer. Keep `src/fields.js` in sync with its Index enum.
- `assets/snow.wasm` and `src/fallback.js` are checked in. Normal builds need no compiler. If WebAssembly is unavailable, the game uses a JavaScript translation of the same simulation.
- `assets/models.gz` contains packed geometry, poses and world instances. `assets/index.json` stores ranges and shader sources. Each instance has 16 column-major transform floats, RGB and a material selector.
- `src/renderer.js` and `src/scene.js` drive WebGL 2 instancing, shadows, snowfall, the camera, and stride-based animation. `src/hud.js` draws the interface. `src/music.js` synthesizes the score and effects in Web Audio, including festive arrangements of Jingle Bells and Deck the Halls.
- `tests/snow.test.js` exercises both simulation backends and compares their results.

To rebuild after changing C++, install Clang with the wasm32 target and wasm-ld, or set the **ZIG** environment variable to a Zig 0.14.1 executable. Run `npm run core`, then `npm test` and `npm run build`. The compiler script also regenerates the JavaScript fallback with Binaryen.

## RUN.world

The RUN edition loads the platform SDK inside the host, handles safe areas and lifecycle events, and saves the high score with appStorage. The offline edition excludes the SDK and uses browser storage. For local testing of the hosted bundle outside the platform, the score stays in memory.

To register this existing project on the intended account, follow the [RUN setup guide](https://series-1.gitbook.io/rundot-docs/readme/getting-started). From the project root use `rundot login` and `rundot init`, selecting `./dist` as the build directory. Registration creates the account-specific `game.config.prod.json`. A 512 × 512 JPEG is included at `public/thumbnail.jpg`. Build with `npm run build` before deploying with the RUN CLI. Registration, deployment and jam submission are separate from a Git push.

The RUN bundle includes the [RUN SDK license](dist/RUN-SDK-LICENSE.md) and [gl-matrix license](dist/GL-MATRIX-LICENSE.md).
