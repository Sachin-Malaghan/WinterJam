import { S } from './fields.js'
const navy = '#132942',
  cream = '#fffaf0',
  yellow = '#ffcf36',
  teal = '#0bd2ce',
  red = '#ec344d'
const { min, max, abs, sin, cos, PI } = Math
const tau = 2 * PI
const snow = Array.from({ length: 138 }, () => [
  Math.random(),
  Math.random(),
  0.6 + Math.random() * 1.65,
])
export function hud(canvas) {
  const c = canvas.getContext('2d')
  let w,
    h,
    scale,
    buttons = [],
    stick = {},
    portrait,
    top,
    bottom,
    left,
    right
  function resize(width, height, ratio, safe) {
    scale = min(width / 420, height / 555)
    w = width / scale
    h = height / scale
    top = 18 + (safe.top || 0) / scale
    bottom = h - 18 - (safe.bottom || 0) / scale
    left = 18 + (safe.left || 0) / scale
    right = w - 18 - (safe.right || 0) / scale
    portrait = w < 715
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    c.setTransform(scale * ratio, 0, 0, scale * ratio, 0, 0)
  }
  function paint(fill, outline, line = 1.7) {
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (outline) {
      c.lineWidth = line
      c.strokeStyle = outline
      c.stroke()
    }
  }
  function rect(x, y, width, height, r, fill, outline, line) {
    c.beginPath()
    c.roundRect(x - width / 2, y - height / 2, width, height, r)
    paint(fill, outline, line)
  }
  function circle(x, y, r, fill, outline, line) {
    c.beginPath()
    c.arc(x, y, r, 0, tau)
    paint(fill, outline, line)
  }
  function label(
    str,
    x,
    y,
    size,
    color = cream,
    outline = null,
    stroke = 3,
    cap = 2000,
  ) {
    c.font = '900 ' + size + 'px "Arial Black","Segoe UI",system-ui,sans-serif'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.lineJoin = 'round'
    if (outline) {
      c.strokeStyle = outline
      c.lineWidth = stroke
      c.strokeText(str, x, y, cap)
    }
    c.fillStyle = color
    c.fillText(str, x, y, cap)
  }
  function shape(a, fill, outline, line) {
    c.beginPath()
    c.moveTo(a[0], a[1])
    for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1])
    c.closePath()
    paint(fill, outline, line)
  }
  function spark(x, y, r, color = cream) {
    shape(
      [
        x,
        y - r,
        x + r * 0.235,
        y - r * 0.215,
        x + r * 0.77,
        y,
        x + r * 0.212,
        y + r * 0.23,
        x,
        y + r,
        x - r * 0.237,
        y + r * 0.2,
        x - r * 0.789,
        y,
        x - r * 0.22,
        y - r * 0.23,
      ],
      color,
    )
  }
  function glow(x, y, r, rgb) {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(' + rgb + ',.96)')
    g.addColorStop(0.49, 'rgba(' + rgb + ',.47)')
    g.addColorStop(1, 'rgba(' + rgb + ',0)')
    circle(x, y, r, g)
  }
  function zone(id, x, y, b, a) {
    buttons.push({ id, x, y, b, a })
  }
  function pill(x, y, b, a, fill = navy, outline = cream) {
    rect(x, y + 3, b, a, a / 2, '#10234ddd')
    rect(x, y, b, a, a / 2, fill, outline, 1.8)
  }
  function button(id, str, x, y, b = 210, a = 49, fill = yellow) {
    zone(id, x, y, b, a + 6)
    pill(x, y, b, a, fill)
    rect(x, y - a * 0.32, b - a * 0.64, 4, 2, '#ffffff6b')
    label(str, x, y + 1, a * 0.405, navy, null, 0, b - 24)
  }
  function title(x, y, size) {
    c.save()
    c.translate(x, y)
    c.scale(size, size)
    c.rotate(-0.068)
    function raised(str, y, s, color, b) {
      label(str, 0, y + 7, s, '#12304b', '#112542', 15, b)
      label(str, 0, y + 2, s, color, '#12304b', 12, b)
      label(str, 0, y, s, color, cream, 2, b)
    }
    raised('DON’T WAKE', -52, 44, yellow, 362)
    raised('THE SNOW', 12, 77, cream, 438)
    spark(198, -47, 15, yellow)
    spark(-204, -41, 9)
    pill(0, 77, 271, 34, '#a72139')
    label('L A N T E R N   S Q U A R E', 0, 77, 14)
    c.restore()
  }
  function marker(m, t, unit) {
    const [x, y] = m.point,
      alarm = m.kind === 'alarm'
    if (x < 0 || x > w || y < -20 || y > h + 25) return
    if (m.kind === 'sleep') {
      label('z Z', x, y, 17, cream, '#365779', 3)
      return
    }
    if (m.kind === 'warning') {
      const r = 10 + sin(t * 9)
      shape([x - r, y + 8, x, y - 12, x + r, y + 8], red, cream, 2)
      label('!', x, y + 1, 13)
      return
    }
    if (m.kind === 'goal') {
      pill(x, y, 78, 28, teal)
      label(m.label, x, y, 15, navy)
      return
    }
    const hot = m.kind === 'hot',
      r = min(19, max(11.75, unit * 0.414)) * (hot ? 1.17 : 1)
    if (!alarm && m.kind !== 'star')
      glow(x, y + 0.58 * unit, unit * 0.92, hot ? '255,223,76' : '112,255,255')
    if (m.kind !== 'star') {
      circle(x, y + 2, r, navy)
      circle(x, y, r, alarm ? red : hot ? yellow : '#0a969f', cream, 2.6)
      label(m.label, x, y, r * 1.51, hot ? navy : cream)
    }
    if (!alarm)
      for (let i = 0; i < 5; i++) {
        let a = t * 1.61 + i * 2.51
        spark(
          x + cos(a) * r * 1.68,
          y + r * 0.83 + sin(a) * r * 1.5,
          r * (0.25 + 0.21 * sin(t * 4 + i)),
          hot ? '#fffba3' : cream,
        )
      }
  }
  function status(game, world) {
    const { f } = game,
      y = top + 22
    const bw = portrait ? 101 : 125,
      wx = portrait ? left + bw + 10 : w * 0.5 - 143,
      ww = portrait ? right - wx - 56 : 286
    pill(left + bw / 2, y, bw, 42)
    circle(left + 22, y, 15, '#f9950b', cream)
    circle(left + 22, y - 1, 12, yellow, '#ffeb7a')
    spark(left + 22, y - 1, 10)
    label(
      (f[S.Pack] + f[S.Bank]).toLocaleString('en-US'),
      left + bw / 2 + 16,
      y,
      21,
      cream,
      null,
      1,
      bw - 46,
    )

    if (f[S.Pack] > 0) {
      rect(left + bw / 2, y + 36, bw - 5, 22, 10, navy)
      label(
        'BAG   ' + f[S.Pack].toLocaleString('en-US'),
        left + bw / 2,
        y + 36,
        13,
        yellow,
        null,
        0,
        bw - 14,
      )
    }
    const middle = wx + ww / 2
    if (f[S.Chasing]) {
      const b = Math.min(ww, 258)
      pill(middle, y, b, 40, '#9e244a')
      label(
        'RUN HOME  •  ' + Math.ceil(f[S.Distance]) + ' m',
        middle + 17,
        y + 1,
        17,
        cream,
        null,
        0,
        b - 55,
      )
      compass(world, middle - b / 2 + 22, y)
    } else if (f[S.Home]) {
      pill(middle, y, Math.min(ww, 230), 36, '#04575e')
      label('LANTERN SQUARE', middle, y + 1, 16, '#aaffde', null, 0, ww - 10)
    } else {
      const b = Math.min(ww, 171)
      pill(middle, y, b, 36)
      label(
        'ESCAPES    ' + f[S.Escapes],
        middle,
        y + 1,
        16,
        cream,
        null,
        0,
        b - 12,
      )
    }
    if (f[S.Power] || f[S.Shield]) {
      const effects = [
        f[S.Shield] ? 'SHIELD' : '',
        f[S.Power] ? 'SPEED ' + Math.ceil(f[S.Power]) + 's' : '',
      ]
        .filter(Boolean)
        .join(' + ')
      label(effects, middle, y + 39, 14, yellow, navy, 4)
    }
    pill(right - 21, y, 43, 43)
    zone('pause', right - 21, y, 52, 52)
    for (let k of [-1, 1]) rect(right - 21 + k * 5, y, 6, 19, 2.6, cream)
  }
  function actions(game) {
    const { f, input } = game
    const size = portrait ? 0.84 : 1,
      y = bottom - 67 * size
    stick = { x: left + 69 * size, y, r: 57 * size }
    const j = input.joy,
      dx = j.x * stick.r * 0.72,
      dy = j.z * stick.r * 0.72
    circle(stick.x, y, stick.r, '#12335b66', '#ffffffc9')
    for (let i = 0; i < 4; i++) {
      c.save()
      c.translate(stick.x, y)
      c.rotate((i * PI) / 2)
      c.scale(size, size)
      shape([-6, -42, 0, -52, 6, -42], '#ffffffbf')
      c.restore()
    }
    circle(stick.x + dx, y + dy, stick.r * 0.437, '#daf2ffff', cream, 2.2)
    if (!portrait) label('W A S D', stick.x, y + 2, 10, navy)
    function action(id, x, y, r, color, key) {
      zone(id, x, y, r * 2.14, r * 2.14)
      c.save()
      c.translate(x, y)
      c.scale(r / 46, r / 46)
      circle(0, 4, 46, navy, cream, 1.6)
      circle(0, 0, 46, color, cream, 2.3)
      circle(0, 0, 41, null, '#ffffff69', 2)
      if (id === 'dig') {
        c.rotate(0.687)
        rect(0, -2, 7, 43, 3, '#d88a26', navy, 1.7)
        rect(0, -23, 17, 12, 4, '#ffb120', navy, 1.7)
        rect(0, -23, 10, 5, 2, teal)
        shape([-12, 8, 12, 8, 12, 23, 0, 33, -12, 23], '#9dbbd0', navy, 2)
        shape([-11, 9, 2, 9, -5, 27, -11, 22], cream)
      } else if (id === 'dash') {
        shape([-2, -28, 18, -28, 5, -6, 21, -6, -12, 31, -5, 6, -21, 6], cream)
        if (f[S.Stamina]) {
          circle(0, 0, 43, '#172c4dba')
          label(f[S.Stamina].toFixed(1), 0, 0, 25)
        }
      } else
        shape([-25, 4, 0, -24, 25, 4, 11, 4, 11, 24, -11, 24, -11, 4], cream)
      c.restore()
      const b = portrait ? 42 : key.length * 7 + 22
      rect(x, y + r - 2, b, 18, 8, navy)
      label(portrait ? id.toUpperCase() : key, x, y + r - 1, 11)
    }
    action(
      'dash',
      right - 146 * size,
      bottom - 42 * size,
      35 * size,
      '#ffb21e',
      'SHIFT',
    )
    action(
      'jump',
      right - 135 * size,
      bottom - 129 * size,
      34 * size,
      '#649aef',
      'SPACE',
    )
    action(
      'dig',
      right - 55 * size,
      y,
      52 * size,
      f[S.Near] >= 0 ? teal : '#259baa',
      'E  DIG',
    )
  }

  function compass(world, x, y) {
    const angle = Math.atan2(0.618 * world.dz, world.dx)
    circle(x, y, 16, navy, cream, 1.2)
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    shape([12, 0, -8, -8, -4, 0, -8, 8], '#19ffd7', cream, 1.4)
    c.restore()
  }
  function menu(game) {
    const { f, paused, title, record, sound } = game
    const mid = w / 2
    if (title) {
      const x = portrait ? mid : w * 0.266,
        y = portrait ? h * 0.196 : h * 0.39
      const s = portrait ? min(w / 526, h / 960) : min(1.26, w / 1024)
      const shade = c.createLinearGradient(
        0,
        0,
        portrait ? 0 : w * 0.62,
        portrait ? h * 0.42 : 0,
      )
      shade.addColorStop(0, '#15336b99')
      shade.addColorStop(1, '#20314b00')
      c.fillStyle = shade
      c.fillRect(0, 0, w, h)
      drawTitle(x, y, s)
      const by = portrait ? h * 0.783 : y + 151 * s
      button('start', game.continue ? 'RESUME' : 'PLAY', x, by, 207, 57)
      button('help', 'HOW TO PLAY', x, by + 62, 161, 34, cream)
      if (record) label('BANKED    ' + record, x, by + 104, 16, cream, navy, 3)
      button(
        'sound',
        sound.muted ? 'SOUND OFF' : 'SOUND ON',
        right - 55,
        top + 20,
        110,
        33,
        cream,
      )
      return
    }
    if (paused || game.help) {
      c.fillStyle = '#0c214577'
      c.fillRect(0, 0, w, h)
      const y = h / 2
      rect(mid, y, 376, 435, 32, navy, cream, 3)
      label(paused ? 'PAUSED' : 'HOW TO PLAY', mid, y - 175, 34, yellow)
      let lines = [
        'Move with WASD, arrows or the stick.',
        'Dig with E at a glowing  ?',
        'Shift dashes. Space jumps.',
        'Ghosts can wake if you get too close.',
        'Follow the arrow to the central ring.',
        'Bank your haul. Keep exploring!',
      ]
      lines.forEach((s, i) =>
        label(s, mid, y - 124 + i * 29, 15, cream, null, 0, 343),
      )
      if (paused) {
        const count = f[S.Collections].toString(2).split('1').length - 1
        label(
          'FINDS ' + count + '/9     •     ESCAPES ' + f[S.Escapes],
          mid,
          y + 33,
          14,
          teal,
        )
      }
      button(
        paused ? 'resume' : 'back',
        paused ? 'RESUME' : 'GOT IT',
        mid,
        y + 84,
        243,
      )
      button(
        'sound',
        sound.muted ? 'SOUND OFF' : 'SOUND ON',
        mid - 79,
        y + 153,
        139,
        39,
        cream,
      )
      button(
        paused ? 'home' : 'start',
        paused ? 'TITLE' : 'PLAY',
        mid + 79,
        y + 153,
        139,
        39,
        teal,
      )
      return
    }
  }
  const drawTitle = title
  function draw(game, world, t) {
    buttons = []
    c.clearRect(0, 0, w, h)
    for (const [a, b, r] of snow) {
      circle(
        (a * w + 11 * t + 14 * sin(b * 20 + t * 0.8)) % w,
        (b * h + t * (12 + 12 * r)) % h,
        r,
        '#ffffffe0',
      )
    }
    const ghost = world.marks.find((m) => m.kind === 'alarm')
    for (const mark of world.marks) {
      const [x, y] = world.player
      if (
        mark.kind !== 'alarm' &&
        Math.abs(mark.point[0] - x) < world.px * 1.35 &&
        Math.abs(mark.point[1] - y) < world.px * 1.85
      ) {
        mark.point[1] = y - world.px * 2.11
      }
      if (
        ghost &&
        mark.kind !== 'alarm' &&
        mark.kind !== 'goal' &&
        Math.abs(ghost.point[0] + world.px * 1.45 - mark.point[0]) <
          world.px * 1.96 &&
        Math.abs(ghost.point[1] - mark.point[1]) < world.px * 2.12
      )
        continue
      if (mark.kind !== 'goal' && mark.point[1] < top + 45) continue
      marker(mark, t, world.px)
    }
    if (game.help || game.title || game.paused) {
      if (game.help && game.title) menu({ ...game, title: false })
      else menu(game)
      return
    }

    const { f } = game
    status(game, world)
    actions(game)
    const toast = game.toast
    if (toast.life > 0) {
      const y = bottom - (portrait ? 194 : 36)
      pill(
        w / 2,
        y,
        min(317, toast.text.length * 10 + 44),
        39,
        toast.bad ? red : yellow,
      )
      label(
        toast.text,
        w / 2,
        y + 1,
        17,
        toast.bad ? cream : navy,
        null,
        0,
        285,
      )
    } else if (f[S.Near] >= 0 && !f[S.Strike]) {
      pill(w / 2, bottom - (portrait ? 180 : 42), 146, 36, yellow)
      label(
        portrait ? 'TAP DIG' : 'E    DIG HERE',
        w / 2,
        bottom - (portrait ? 180 : 42),
        16,
        navy,
      )
    }
  }
  function hit(x, y) {
    for (let z of buttons)
      if (abs(x - z.x) <= z.b / 2 && abs(y - z.y) <= z.a / 2) return z.id
    if (Math.hypot(x - stick.x, y - stick.y) < stick.r * 1.65) return 'joy'
  }
  return {
    draw,
    hit,
    resize,
    get scale() {
      return scale
    },
    get stick() {
      return stick
    },
    get w() {
      return w
    },
    get h() {
      return h
    },
  }
}
