import { S } from './fields.js'
// A small score sequencer. The village theme and bass line follow the film.
// Success quotes the traditional carols Jingle Bells and Deck the Halls.
const village = [
  [74, 78, 81, 86, 0, 81, 83, 81],
  [78, 0, 74, 71, 0, 78, 81, 0],
  [79, 83, 86, 0, 90, 86, 83, 0],
  [81, 0, 76, 73, 0, 69, 73, 76],
  [71, 74, 0, 78, 83, 81, 78, 74],
  [73, 78, 82, 85, 0, 82, 78, 0],
  [74, 0, 71, 74, 79, 81, 83, 0],
  [81, 76, 73, 69, 76, 0, 73, 0],
]
const harmony = [
  [38, 62, 66, 69],
  [35, 59, 62, 66],
  [31, 59, 62, 67],
  [33, 61, 64, 69],
  [35, 59, 62, 66],
  [30, 58, 61, 66],
  [31, 59, 62, 67],
  [33, 61, 64, 69],
]
const jingle = [
  78, 0, 78, 0, 78, 0, 0, 0, 78, 0, 78, 0, 78, 0, 0, 0, 78, 0, 81, 0, 74, 0, 76,
  0, 78, 0, 0, 0, 0, 0, 0, 0, 79, 0, 79, 0, 79, 0, 79, 79, 79, 0, 78, 0, 78, 0,
  78, 78, 81, 0, 81, 0, 79, 0, 76, 0, 74,
]
const holly = [
  81, 0, 0, 79, 78, 0, 76, 0, 74, 0, 76, 0, 78, 0, 74, 0, 76, 78, 79, 76, 78, 0,
  0, 76, 74, 0, 73, 0, 74,
]
const hz = (n) => 440 * 2 ** ((n - 69) / 12)
export function music() {
  let c,
    bus,
    noise,
    muted = false,
    blocked = false,
    when = 0,
    beat = 0,
    state = '',
    quietUntil = 0,
    nextFoot = 0
  function unlock() {
    if (!window.AudioContext) return
    if (!c) {
      c = new AudioContext()
      bus = c.createGain()
      bus.gain.value = muted ? 0 : 0.59
      const limit = c.createDynamicsCompressor()
      bus.connect(limit)
      limit.connect(c.destination)
      const echo = c.createDelay(),
        gain = c.createGain()
      echo.delayTime.value = 0.182
      gain.gain.value = 0.159
      bus.connect(echo)
      echo.connect(gain)
      gain.connect(limit)
      noise = c.createBuffer(1, c.sampleRate, c.sampleRate)
      const a = noise.getChannelData(0)
      for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1
    }
    if (c.state === 'suspended' && !blocked) c.resume().catch(() => {})
  }
  function toggle() {
    muted = !muted
    if (c) bus.gain.setTargetAtTime(muted ? 0 : 0.59, c.currentTime, 0.023)
  }
  function pause(value) {
    blocked = value
    if (c) (value ? c.suspend() : c.resume()).catch(() => {})
  }
  function tone(f, t, length, volume, type = 'sine', end = f, attack = 0.008) {
    const osc = c.createOscillator(),
      g = c.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(f, t)
    osc.frequency.exponentialRampToValueAtTime(end, t + length)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(volume, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + length)
    osc.connect(g)
    g.connect(bus)
    osc.start(t)
    osc.stop(t + length)
  }
  function bell(n, t, v = 0.1, len = 1.15) {
    if (!n) return
    const f = hz(n)
    tone(f, t, len, v)
    tone(f * 2.003, t, len * 0.62, v * 0.32)
    tone(f * 3.997, t, len * 0.41, v * 0.14)
  }
  function rush(t, d, v, f) {
    const s = c.createBufferSource(),
      g = c.createGain(),
      filter = c.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = f
    filter.Q.value = 0.79
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(v, t + 0.024)
    g.gain.exponentialRampToValueAtTime(0.0001, t + d)
    s.buffer = noise
    s.connect(filter)
    filter.connect(g)
    g.connect(bus)
    s.start(t)
    s.stop(t + d)
  }
  function carol(full) {
    const phrase = full ? jingle : holly.slice(0, full === false ? 29 : 9)
    const step = full ? 0.166 : 0.146
    quietUntil = c.currentTime + phrase.length * step + 0.35
    phrase.forEach((n, i) => {
      const t = c.currentTime + 0.04 + step * i
      if (n) {
        bell(n, t, 0.162, 1.39)
        tone(hz(n - 12), t, 0.63, 0.07, 'triangle')
      }
      if (i % 4 === 0) {
        const chord =
          harmony[(full ? [0, 0, 0, 0, 2, 0, 3, 0] : [0, 0, 3, 0])[i >> 3]]
        tone(hz(chord[0] + 12), t, 1.02, 0.12, 'triangle')
        chord
          .slice(1)
          .forEach((m, k) =>
            tone(
              hz(m),
              t + k * 0.014,
              1.46,
              0.048,
              'triangle',
              hz(m) * 1.004,
              0.1,
            ),
          )
      } else if (i % 4 === 2) rush(t, 0.15, 0.057, 7000)
    })
  }
  function tick(game) {
    if (!c || blocked || muted) return
    const key = game.title
      ? 'title'
      : game.f[S.Chasing]
        ? 'chase'
        : game.f[S.Phase] >= 5
          ? 'menu'
          : 'village'
    const now = c.currentTime
    if (state !== key) {
      state = key
      beat = 0
      when = now
      quietUntil = key === 'chase' ? 0 : quietUntil
    }
    if (now < quietUntil || key === 'menu') return
    when = Math.max(now, when)
    const fast = state === 'chase',
      step = fast ? 0.137 : 0.234
    while (when < now + 0.145) {
      let j = beat % 8,
        i = (beat >> 3) % 8,
        ch = harmony[i]
      if (fast) {
        const m = [
          59, 71, 62, 66, 59, 71, 62, 66, 55, 67, 59, 62, 54, 66, 58, 61,
        ][beat % 16]
        tone(hz(m), when, 0.253, 0.095, 'triangle')
        if (!(j % 2)) {
          tone(127, when, 0.3, 0.185, 'sine', 42)
          rush(when, 0.133, 0.047, 3400)
        }
      } else {
        if (j % 4 === 0)
          tone(
            hz(ch[0] + 12 + (j === 4 ? 7 : 0)),
            when,
            0.68,
            0.115,
            'triangle',
          )
        if (j % 4 === 2)
          for (let m of ch.slice(1)) tone(hz(m), when, 0.319, 0.04, 'triangle')
        if (beat % 128 < 64 || j % 2 === 0)
          bell(village[i][j], when, j % 2 ? 0.038 : 0.069, 0.961)
      }
      when += step
      beat++
    }
  }
  function cue(ev, item) {
    if (!c || muted) return
    const t = c.currentTime
    if (ev === 1) {
      rush(t, 0.367, 0.42, 1300)
      tone(246, t, 0.18, 0.171, 'triangle', 76)
    }
    if (ev === 2) {
      if (item === 0) {
        tone(850, t, 0.165, 0.15, 'sine', 1470)
        tone(1420, t + 0.15, 0.206, 0.112, 'sine', 820)
      } else if (item === 1 || item === 6) bell(86, t, 0.22, 2.18)
      else if (item === 8) carol()
      else
        [74, 78, 81, 86].forEach((n, i) => bell(n, t + i * 0.097, 0.14, 0.95))
    }
    if (ev === 3) {
      quietUntil = 0
      tone(123, t, 0.854, 0.32, 'triangle', 39)
      rush(t, 0.693, 0.57, 164)
      tone(146, t + 0.24, 0.511, 0.154, 'triangle', 344)
    }
    if (ev === 4 || ev === 7) {
      rush(t, 0.447, 0.482, 322)
      tone(291, t, 0.521, 0.26, 'triangle', 64)
      if (ev === 7)
        [71, 69, 66, 59].forEach((n, j) => bell(n, t + j * 0.25, 0.11))
    }
    if (ev === 5 || ev === 6) carol(ev === 6)
    if (ev === 8) tone(236, t, 0.325, 0.125, 'sine', 711)
    if (ev === 9) rush(t, 0.435, 0.244, 1890)
    if (ev === 10 || ev === 12) tone(221, t, 0.24, 0.13, 'triangle', 136)
    if (ev === 11 || ev === 0) bell(81, t, 0.088)
  }
  function foot() {
    if (!c || muted || c.currentTime < nextFoot) return
    nextFoot = c.currentTime + 0.174
    rush(c.currentTime, 0.152, 0.12, 1223)
  }
  return {
    tick,
    toggle,
    cue,
    unlock,
    pause,
    foot,
    get muted() {
      return muted
    },
  }
}
