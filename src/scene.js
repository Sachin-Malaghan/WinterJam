import { S } from './fields.js'
import { mat4 } from 'gl-matrix'
const { sin, cos, abs, max, min, PI, random } = Math
const deck = (z) =>
  z > 6.5 && z < 12.05 ? 0.29 + 0.25 * cos((z - 9.44) * 0.62) : 0
const cycle = (u) => Math.floor((u % 1) * 24)
const coats = [
  [0.99, 0.45, 0.06],
  [0.75, 0.09, 0.2],
  [0.11, 0.39, 0.76],
  [0.12, 0.64, 0.54],
  [0.43, 0.13, 0.6],
]
const treasures = [
  'pip0',
  'loot4',
  'loot0',
  'loot1',
  'loot2',
  'loot3',
  'loot0',
  'mitten',
  'star',
  'flake',
  'loot0',
]
const heroScale = 0.85,
  pipScale = 0.9
export function village(renderer) {
  const { prepare, add, paint } = renderer
  let cx = 0,
    cz = 1,
    prints = [],
    flakes = [],
    last = 0,
    zoom = 1,
    trauma = 0
  function spray(x, z, count = 28, tint = 0, force = 1, y = 0.38) {
    for (let i = 0; i < count; i++) {
      const a = random() * 2 * PI,
        r = (0.75 + random() * 2.6) * force
      flakes.push({
        x,
        y: y + deck(z),
        z,
        vx: r * sin(a),
        vy: (2.1 + random() * 3.5) * force,
        vz: r * cos(a),
        size: 0.034 + random() * 0.111,
        tint: i % 5 ? tint : 1,
      })
    }
  }
  function reset() {
    prints = []
    flakes = []
    last = 0
    trauma = 0
  }
  function kick() {
    trauma = 0.32
  }
  function frame(game, w, h, dt, t) {
    const { f, piles, balls, title, sound } = game
    const state = f[S.Phase],
      chasing = f[S.Chasing],
      win = state === 5
    const x = win ? 3.36 : f[S.X],
      z = win ? 79.45 : f[S.Z]
    const portrait = w < 715
    const tx = title ? 0 : win ? 0 : x * (portrait ? 0.86 : 0.55)
    const tz = title
      ? portrait
        ? -1.8
        : 0.7
      : win
        ? 75.47
        : z - (chasing ? 2.1 : 0.84)
    const targetZoom = title
      ? portrait
        ? 1
        : 1.06
      : win
        ? 0.99
        : chasing
          ? 0.86
          : 0.948
    const k = 1 - Math.exp(-dt * 6)
    cx += (tx - cx) * k
    cz += (tz - cz) * k
    zoom += (targetZoom - zoom) * k
    const hw = min(18.8, max(6.2, (6.53 * w) / h / zoom)),
      hh = (hw * h) / w
    const px = (w * 0.5) / hw
    const offset = (random() - 0.5) * trauma
    trauma = max(0, trauma - dt)
    const viewX = cx + offset,
      viewZ = cz + offset * 0.63
    const project = (x, y, z) => [
      w * 0.5 + (x - viewX) * px,
      h * 0.5 + ((z - viewZ) * 0.618 - y * 0.7862) * px,
    ]
    const marks = []
    const mark = (label, x, y, z, kind = '') =>
      marks.push({ label, point: project(x, y, z), kind })
    prepare(viewX, viewZ, hw, hh, t)
    if (cz > 48) add(win ? 'lit' : 'dark')
    // Neighbours around town, then a little skating party on the frozen lake.
    function npc(x, z, index, yaw, walking = false) {
      if (abs(z - cz) > hh * 1.63 + 4 || abs(x - cx) > hw + 1) return
      add(
        (walking ? 'walk' : 'wave') +
          cycle(t * (walking ? 1.75 : 0.957) + index * 0.37),
        x,
        0,
        z,
        yaw,
        1,
        null,
        coats[index % 5],
      )
    }
    npc(-7.79, 3.52, 1, 0.64)
    npc(7 + 0.55 * sin(t * 1.33), -1.62, 4, 1.45 * cos(t * 1.33), true)
    npc(5.93, 16.94, 2, -0.88)
    npc(-3.52, 14, 3, 0.724)
    for (let i = 0; i < 13; i++) {
      const side = i % 2 === 0 ? 1 : -1
      npc(
        side * (7.26 + 0.51 * cos(t + i)),
        22.7 + i * 4.22 + sin(t * 0.78 + i) * 1.05,
        i,
        -side * 0.81 + cos(t * 0.78 + i),
        true,
      )
    }
    for (let i = 0; i < 3; i++) {
      const a = t * 0.636 + i * 2.094
      npc(2.2 + 2.94 * cos(a), 43.21 + 2.33 * sin(a), i + 2, -a, true)
    }
    if (title) {
      const shift = portrait ? 0.1 : 2.15
      add(
        'stare' + cycle(t * 0.63),
        shift + (portrait ? 2.15 : 2.94),
        -0.27,
        1.22,
        -0.41,
        portrait ? 1.04 : 1.31,
      )
      add(
        'idle' + cycle(t * 0.955),
        shift - (portrait ? 2.1 : 0.67),
        0,
        3.24,
        0.32,
        heroScale * (portrait ? 1.36 : 1.61),
      )
      add(
        'pip' + cycle(t * 1.86),
        shift + (portrait ? -0.54 : 0.995),
        0.13 * abs(sin(t * 3)),
        4.24,
        -0.3,
        1.42 * pipScale,
      )
      add('open', shift - 0.24, 0, 1.7, 0.4, 1.14)
      add('loot0', shift - 0.24, 1.58 + 0.121 * sin(t * 3), 1.7, t, 1.08)
      add('present', -3.86, 0, 3.46, 0.534, 1.54)
    } else {
      if (state <= 2 || state === 7) {
        const asleep = !chasing
        if (asleep) {
          const a = sin(2.64 * t)
          add('snow0', 4.63, 0, 0, 0, 2.04 + 0.064 * a)
          add('cap', 4.63, 1.28 + 0.086 * a, 0, -0.62, 0.92)
          mark('z Z', 4.63, 2.32 + 0.16 * a, 0, 'sleep')
        }
      }
      for (let i = 0; i < piles.length; i += 5) {
        const ax = piles[i],
          az = piles[i + 1],
          item = piles[i + 2],
          done = piles[i + 3],
          vault = item === 6
        if (
          abs(az - cz) > hh * 1.65 + 3 ||
          (state === 0 && i === 5) ||
          (i > 5 && state !== 3 && state !== 4 && state !== 8)
        )
          continue
        let hit =
          f[S.Active] === i / 5 && f[S.Strike] > 0.315 && f[S.Strike] < 0.496
        add(
          done ? 'snow2' : hit ? 'snow1' : 'snow0',
          ax,
          0.018,
          az,
          i * 0.22,
          vault ? 1.37 : 1.04,
        )
        if (!done) {
          mark(
            '?',
            ax,
            1.35 + 0.122 * sin(t * 3 + i),
            az,
            f[S.Near] === i / 5 ? 'hot' : 'cache',
          )
          if (vault) add('shut', ax, 0.23, az, -0.19, 1.31)
        } else {
          if (vault || item === 1)
            add('open', ax, 0.06, az, -0.35, vault ? 1.4 : 1)
          if (f[S.Last] === i / 5 && f[S.Find] > 0 && item !== 0) {
            const u = 2.1 - f[S.Find],
              b = state >= 7 ? 1 : min(1, u * 6, f[S.Find] * 2.6)
            add(
              treasures[item],
              ax,
              1.31 + 0.36 * b + 0.136 * sin(3 * t),
              az,
              0.55 * sin(t * 2),
              b * 1.3,
            )
            mark('', ax, 1.86, az, 'star')
          }
        }
      }
      if (state === 2) mark('SLED', 4.42, 2.27, 15.58, 'goal')
      if (state === 4) {
        for (let i of [-1, 1]) add('flag', i * 3.6, 0, 79.86, i === 1 ? PI : 0)
        mark('HOME', 0, 1.21, 80.13, 'goal')
      }
      if (chasing) {
        const growth = f[S.Grow]
        const yaw = Math.atan2(x - f[S.GX], z - f[S.GZ])
        add(
          (growth < 1 ? 'stare' : 'chase') + cycle(t * 1.55),
          f[S.GX],
          deck(f[S.GZ]) - 4.62 * (1 - growth),
          f[S.GZ],
          yaw,
          1.115,
        )
        mark('!', f[S.GX] - 1.58, 3.05 * growth, f[S.GZ], 'alarm')
      }
      for (let j = 0; j < balls.length; j += 3) {
        const bx = balls[j],
          bz = balls[j + 1]
        if (!balls[j + 2] || abs(bz - cz) > hh * 1.68 + 2) continue
        const ball = mat4.fromTranslation([], [bx, 0.675, bz])
        mat4.rotateZ(ball, ball, -bx / 0.68)
        add('rolling', 0, 0, 0, 0, 1, ball)
        if (abs(bx - x) < 5.8 && abs(bz - z) < 5.6)
          mark('!', bx, 1.93, bz, 'warning')
      }
      const jumping = sin((f[S.Jump] * PI) / 0.689)
      const ground = deck(z)
      if (f[S.Travel] - last > 0.584 && f[S.Jump] === 0) {
        const side = prints.length % 2 ? 0.176 : -0.176
        prints.push({
          x: x + side * cos(f[S.Yaw]),
          z: z - side * sin(f[S.Yaw]),
          angle: f[S.Yaw],
          time: t,
          ground,
        })
        spray(x, z, 4, 0, 0.45, 0.09)
        last = f[S.Travel]
        sound.foot()
      }
      while (prints.length && prints[0].time < t - 3) prints.shift()
      for (const p of prints)
        add(
          'print',
          p.x,
          p.ground + 0.026,
          p.z,
          p.angle,
          min(1, 3 - t + p.time),
        )
      if (f[S.Carry]) {
        let bounce = abs(sin(t * 8)) * (f[S.Speed] > 0.2 ? 0.166 : 0.047)
        let px = f[S.PX],
          pz = f[S.PZ]
        if (f[S.Last] === 0 && f[S.Find] > 0.75) {
          const u = (2.1 - f[S.Find]) / 1.35
          px += (piles[0] - px) * (1 - u)
          pz += (piles[1] - pz) * (1 - u)
          bounce += sin(u * PI) * 1.57
        }
        if (win) {
          px = x - 1.23
          pz = z + 0.37
        }
        add(
          'pip' + cycle(t * 2.13),
          px,
          deck(pz) + bounce,
          pz,
          win ? 0.25 : f[S.PYaw],
          1.155 * pipScale,
        )
      }
      add('ring', x, 0.034 + ground, z, 0, 1.04 * heroScale)
      let pose = 'idle' + cycle(t * 0.955)
      if (win) pose = 'cheer' + cycle(t * 1.55)
      else if (f[S.Strike])
        pose = 'dig' + min(23, Math.floor((1 - f[S.Strike] / 0.64) * 24))
      else if (f[S.Jump]) pose = 'run' + (f[S.Jump] > 0.34 ? 6 : 18)
      else if (f[S.Speed] > 0.12)
        pose = 'run' + cycle(f[S.Travel] / (2.27 * heroScale))
      const flicker =
        f[S.Invincible] > 0 && f[S.Hearts] < 3 ? 0.054 * sin(t * 36) : 0
      add(
        pose,
        x,
        ground + jumping * 1.77 + (win ? 0.29 * abs(sin(t * 5)) : 0),
        z,
        win ? 0.18 * sin(t * 3) : f[S.Yaw],
        heroScale * (1.19 + flicker),
      )
      if (win && random() < dt * 4)
        spray((random() - 0.5) * 9, 76, 25, random() < 0.5 ? 3 : 4, 1.34, 3.65)
    }
    for (let i = flakes.length - 1; i >= 0; i--) {
      const p = flakes[i]
      p.vy -= dt * 11.34
      p.x += dt * p.vx
      p.z += dt * p.vz
      p.y += p.vy * dt
      if (p.y <= 0) {
        flakes.splice(i, 1)
        continue
      }
      add('ball' + p.tint, p.x, p.y, p.z, 0, p.size)
    }
    paint(t, min(1, max(0, (cz - 27) / 40)))
    return { marks, px }
  }
  return { frame, spray, reset, kick }
}
