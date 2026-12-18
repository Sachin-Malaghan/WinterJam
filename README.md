# Don't Wake the Snow · Lantern Square

![Lantern Square](public/thumbnail.jpg)

An endless 3D treasure hunt for the RUN.world Snow Surprise jam. Explore a snowbound city with Pip the penguin. If you wake the ghost, get back to the glowing circle beneath the Christmas tree.

## Play

Download **[Dont-Wake-the-Snow.html](Dont-Wake-the-Snow.html)** with **Download raw file** and open it in a recent WebGL 2 browser. The file works offline. Sound starts after interaction.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Start or continue | Enter | Play or Resume |
| Run | WASD or arrows | Left stick |
| Dig | E or X | Shovel |
| Jump | Space | Up arrow |
| Dash | Shift | Lightning |
| Pause or resume | Escape or P | Pause button |
| Sound | M | Sound button in the menu |

### Explore

Start in Lantern Square. Wander in any direction through cottages, markets, woods and the frozen lake. The outer streets wrap around to the opposite side of the same city. There are 143 glowing dig sites, nine kinds of treasure and one refuge. Dug spots refill after a short wait.

![Lantern Square and its glowing refuge](screenshots/square.jpg)

### Wake the ghost

Dig at a question mark or brush against a haunted mound. A shaking pile might give the ghost away. Once awake, it can float through buildings and chase you anywhere. Follow the compass in the red banner to the central ring. Digging along the way gives double the usual reward. A potion makes you faster, a mitten protects against one hit, and a snowflake refills your dash.

If the ghost catches you, it steals 20% of the points in your bag, rounded down. Your dash recharges and you keep running. Banked points are safe.

![Escaping the ghost](screenshots/chase.jpg)

### Get home

Entering the ring banks your loot. During a chase, it also puts the ghost back to sleep, awards 350 points for a clean escape or 150 after a hit, and reshuffles the city’s hidden surprises. Walk straight out to start exploring again. Every third escape plays a longer Christmas celebration.

The game saves your banked points, escape count and collection when storage is available. Open the pause menu to check your collection. Reloading begins at the square with your saved progress. Items still in your bag and active chases belong to the current session.

## Build and test

Use Node.js 22 or 24 with npm.

```sh
npm ci
npm test
npm run build
npm run dev
```

The local preview runs at [127.0.0.1:5173](http://127.0.0.1:5173). The build writes a relative-path web bundle to `dist/` and a separate offline HTML file to the repository root. There is no remote asset server.

- `src/snow.cpp` implements the simulation, movement, pursuit, treasures, hazards, and scoring. The 90 Hz simulation exports shared float buffers for the player, city blocks and treasure sites. Keep `src/fields.js` in sync with its Index enum.
- `assets/snow.wasm` and `src/fallback.js` are checked in. Normal builds need no compiler. If WebAssembly is unavailable, the game uses a JavaScript translation of the same simulation.
- `assets/models.gz` contains packed geometry, poses and world instances. `assets/index.json` stores ranges and shader sources. Each instance has 16 column-major transform floats, RGB and a material selector.
- `src/renderer.js` and `src/scene.js` drive WebGL 2 instancing, shadows, snowfall, the camera, and stride-based animation. `src/hud.js` draws the interface. `src/music.js` synthesizes the score and effects in Web Audio, including festive arrangements of Jingle Bells and Deck the Halls.
- `tests/snow.test.js` exercises both simulation backends and compares their results.

To rebuild after changing C++, install Clang with the wasm32 target and wasm-ld, or set the **ZIG** environment variable to a Zig 0.14.1 executable. Run `npm run core`, then `npm test` and `npm run build`. The compiler script also regenerates the JavaScript fallback with Binaryen.

## RUN.world

The RUN edition loads the platform SDK inside the host, handles safe areas and lifecycle events, and saves banked points, escapes and discovered item types with appStorage. The offline edition excludes the SDK and uses browser storage. For local testing of the hosted bundle outside the platform, progress stays in memory.

To register this existing project on the intended account, follow the [RUN setup guide](https://series-1.gitbook.io/rundot-docs/readme/getting-started). From the project root use `rundot login` and `rundot init`, selecting `./dist` as the build directory. Registration creates the account-specific `game.config.prod.json`. A 512 × 512 JPEG is included at `public/thumbnail.jpg`. Build with `npm run build` before deploying with the RUN CLI. Registration, deployment and jam submission are separate from a Git push.

The RUN bundle includes the [RUN SDK license](dist/RUN-SDK-LICENSE.md) and [gl-matrix license](dist/GL-MATRIX-LICENSE.md).
