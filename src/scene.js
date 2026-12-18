import { S } from './fields.js'
import { mat4 } from 'gl-matrix'
const { sin, cos, abs, max, min, PI, random } = Math
const cycle = (u) => Math.floor((u % 1) * 24)
const coats = [
  [0.99, 0.45, 0.06],
  [0.75, 0.09, 0.2],
  [0.11, 0.39, 0.76],
  [0.12, 0.64, 0.54],
  [0.43, 0.13, 0.6],
]
const treasures = [
  '',
  'loot4',
  'loot0',
  'loot1',
  'loot2',
  'loot3',
  'open',
  'mitten',
  'star',
  'flake',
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
        y,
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
    cx = 0
    cz = 0
  }
  function kick() {
    trauma = 0.32
  }
  function frame(game, w, h, dt, t) {
    const { f, piles, lots, title, sound, span } = game
    const x = f[S.X],
      z = f[S.Z],
      chasing = f[S.Chasing]
    const wrap = (d) => d - span * Math.floor(d / span + 0.5)
    const nearX = (a) => cx + wrap(a - cx),
      nearZ = (a) => cz + wrap(a - cz)
    const portrait = w < 715
    const k = 1 - Math.exp(-dt * 6.8)
    // Open the view by roughly half, with a further pullback during pursuit.
    const width = title
      ? max(6.2, (6.53 * w) / h / 1.06)
      : max(9.25, (w / h) * 10.15) * (chasing ? 1.105 : 1)
    const tx = title ? 0 : x + (chasing ? Math.tanh(wrap(-x) * 0.2) * 0.46 : 0)
    const tz = title ? (portrait ? -1.8 : 0.7) : z - 1.06
    if (title || abs(tx - cx) > 8 || abs(tz - cz) > 10) {
      cx = tx
      cz = tz
    }
    cx += (tx - cx) * k
    cz += (tz - cz) * k
    zoom += (width - zoom) * k
    if (zoom < 5) zoom = width
    const hw = min(27.8, zoom),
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
    prepare(viewX, viewZ, hw, hh, t, title, x, z)
    const sqx = nearX(0),
      sqz = nearZ(0)
    const visible = (x, z, pad = 3) =>
      abs(x - cx) < hw + pad && abs(z - cz) < hh * 1.62 + pad + 3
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

    if (title) {
      npc(-7.79, 3.52, 1, 0.64)
      npc(7 + 0.55 * sin(t * 1.33), -1.62, 4, 1.45 * cos(t * 1.33), true)
      const shift = portrait ? 0.1 : 2.15
      add(
        'spirit' + Math.floor((t * 10) % 16),
        shift + (portrait ? 2.15 : 2.94),
        -0.24 + 0.148 * sin(t * 2),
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
      if (visible(sqx, sqz, 12)) {
        add('square', sqx, 0, sqz)
        add(
          'star',
          sqx,
          6.92 + 0.108 * sin(t * 2.7),
          sqz - 5.85,
          0.33 * sin(t),
          1.54,
        )
        mark('SAFE', sqx, 0.28, sqz + 4.6, 'goal')
        for (let j = 0; j < 14; j++) {
          let a = t * 0.44 + (j * PI) / 7
          add(
            j % 3 ? 'ball2' : 'ball3',
            sqx + 4.15 * cos(a),
            0.24 + 0.32 * (1 + sin(t * 2 + j)),
            sqz + 4.15 * sin(a),
            0,
            0.069,
          )
        }
        npc(sqx - 8, sqz - 4.6, 3, 0.59)
        npc(sqx + 8, sqz - 4.35, 1, -0.56)
      }
      for (let j = 0; j < lots.length; j += 6) {
        const ax = nearX(lots[j]),
          az = nearZ(lots[j + 1])
        if (!visible(ax, az, 6)) continue
        const kind = lots[j + 2],
          yaw = lots[j + 4],
          size = lots[j + 5]
        add('lot' + kind, ax, 0, az, yaw, size)
        if (kind === 8) {
          const m = mat4.fromTranslation([], [ax, 0, az])
          mat4.rotateY(m, m, yaw)
          mat4.scale(m, m, [size, size, size])
          mat4.translate(m, m, [0, 4.296, 1.694])
          mat4.rotateZ(m, m, -0.483 * t)
          add('sails', 0, 0, 0, 0, 1, m)
        }
        if (kind === 9) continue
        if ((j / 6) % 3 === 1 || kind === 5) {
          const a = t * 0.72 + j * 1.17
          npc(
            ax + sin(a) * 2.34,
            az + 3.4 + 0.43 * cos(a),
            j / 6,
            cos(a) * 1.42,
            true,
          )
        }
        if (kind < 5)
          for (let u = 0; u < 3; u++) {
            const phase = (t * 0.37 + u / 3 + j * 0.07) % 1
            add(
              'ball0',
              ax + 1.136 * size * cos(yaw) + phase * phase * 1.1,
              4.56 * size + phase * 1.8,
              az - 1.136 * size * sin(yaw) - 0.4,
              0,
              0.17 * sin(PI * phase) + 0.026,
            )
          }
      }
      for (let i = 0; i < 5; i++) {
        const a = t * 0.65 + i * 1.257
        npc(nearX(25 + 6.45 * cos(a)), nearZ(-25 + 4.8 * sin(a)), i, -a, true)
      }
      for (let i = 0; i < piles.length; i += 4) {
        const ax = nearX(piles[i]),
          az = nearZ(piles[i + 1]),
          item = piles[i + 2],
          done = piles[i + 3]
        if (!visible(ax, az, 2)) continue
        const hot = f[S.Near] === i / 4,
          hit =
            f[S.Active] === i / 4 && f[S.Strike] > 0.315 && f[S.Strike] < 0.496
        const shake =
          !done && item === 10 && Math.hypot(ax - x, az - z) < 4
            ? 0.091 * sin(t * 19)
            : 0
        add(
          done ? 'snow2' : hit ? 'snow1' : 'snow0',
          ax + shake,
          0.018,
          az,
          i * 0.21,
          1.17,
        )
        if (!done) {
          mark(
            '?',
            ax,
            1.51 + 0.163 * sin(t * 3 + i),
            az,
            hot ? 'hot' : 'cache',
          )
        } else if (f[S.Last] === i / 4 && f[S.Find] > 0 && item !== 10) {
          const u = 2.1 - f[S.Find],
            b = min(1, u * 6, f[S.Find] * 2.6)
          add(
            treasures[item],
            ax,
            1.51 + 0.36 * b + 0.136 * sin(3 * t),
            az,
            0.55 * sin(t * 2),
            b * 1.32,
          )
          mark('', ax, 1.86, az, 'star')
        }
      }
      if (chasing) {
        const gx = nearX(f[S.GX]),
          gz = nearZ(f[S.GZ]),
          g = f[S.Grow]
        const a = Math.atan2(x - gx, z - gz)
        const height = 0.29 + 0.23 * sin(t * 4.17) - 4.85 * (1 - g)
        add('spirit' + Math.floor((t * 15) % 16), gx, height, gz, a, 1.09)
        for (let j = 0; j < 9; j++) {
          const u = (t * 1.3 + j / 9) % 1
          add(
            j % 2 ? 'ball1' : 'ball2',
            gx - 3.4 * u * sin(a) + 0.37 * sin(j * 4 + t * 3),
            height + 0.51 + u * 0.97,
            gz - 3.4 * u * cos(a) + 0.46 * sin(j),
            0,
            0.151 * (1 - u),
          )
        }
        mark('!', gx - 1.45, 3.51 * g, gz, 'alarm')
      }
      const jumping = sin((f[S.Jump] * PI) / 0.689)
      if (f[S.Travel] - last > 0.59 && !f[S.Jump]) {
        const side = prints.length % 2 ? 0.176 : -0.176
        prints.push({
          x: x + side * cos(f[S.Yaw]),
          z: z - side * sin(f[S.Yaw]),
          angle: f[S.Yaw],
          time: t,
        })
        spray(x, z, 4, 0, 0.45, 0.09)
        last = f[S.Travel]
        sound.foot()
      }
      while (prints.length && prints[0].time < t - 3) prints.shift()
      for (const p of prints)
        add('print', p.x, 0.026, p.z, p.angle, min(1, 3 - t + p.time))
      const bounce = abs(sin(t * 8)) * (f[S.Speed] > 0.2 ? 0.166 : 0.047)
      add(
        'pip' + cycle(t * 2.13),
        f[S.PX],
        bounce,
        f[S.PZ],
        f[S.PYaw],
        1.155 * pipScale,
      )
      add('ring', x, 0.038, z, 0, 1.1 * heroScale)
      const celebrate = f[S.Cheer] > 0 && f[S.Speed] < 0.1
      let pose = 'idle' + cycle(t * 0.955)
      if (celebrate) pose = 'cheer' + cycle(t * 1.55)
      else if (f[S.Strike])
        pose = 'dig' + min(23, Math.floor((1 - f[S.Strike] / 0.64) * 24))
      else if (f[S.Jump]) pose = 'run' + (f[S.Jump] > 0.34 ? 6 : 18)
      else if (f[S.Speed] > 0.12)
        pose = 'run' + cycle(f[S.Travel] / (2.27 * heroScale))
      const flicker = f[S.Invincible] > 0 && f[S.Hits] ? 0.054 * sin(t * 36) : 0
      add(
        pose,
        x,
        jumping * 1.77 + (celebrate ? 0.29 * abs(sin(t * 5)) : 0),
        z,
        celebrate ? 0.18 * sin(t * 3) : f[S.Yaw],
        heroScale * (1.19 + flicker),
      )
      if (f[S.Cheer] > 0 && random() < dt * 4)
        spray(
          sqx + (random() - 0.5) * 9,
          sqz - 3,
          22,
          random() < 0.5 ? 3 : 4,
          1.34,
          2.16,
        )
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

    paint(
      t,
      title
        ? 0
        : min(1, (chasing ? 0.65 : 0.065) + 0.22 * (1 - cos(t * 0.036))),
    )
    return {
      marks,
      px,
      player: project(x, 1.05, z),
      dx: wrap(-x),
      dz: wrap(-z),
    }
  }
  return { frame, spray, reset, kick }
}
