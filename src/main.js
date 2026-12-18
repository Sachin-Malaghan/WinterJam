import { S } from './fields.js'
import wasm from '../assets/snow.wasm'
import * as fallback from './fallback.js'
import { renderer } from './renderer.js'
import { village } from './scene.js'
import { hud } from './hud.js'
import { music } from './music.js'
const itemNames = [
  'PIP RESCUED',
  'GOLDEN BELL',
  'ROYAL CROWN',
  'COOLING POTION',
  'ICE OPAL',
  'FROST KEY',
  'VAULT',
  'WARM MITTEN',
  'WISHING STAR',
  'NOISY FLAKE',
  'SLEEPER!',
]
const key = 'winter-best-v1'
const canvas = document.querySelector('#world'),
  panel = document.querySelector('#hud'),
  loading = document.querySelector('#loading')
async function play() {
  const sound = music(),
    ui = hud(panel)
  let safe = {},
    host,
    background = false,
    hostPaused = false,
    perf = 1
  function size() {
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    const renderRatio =
      Math.min(Math.sqrt(1700000 / (innerWidth * innerHeight)), ratio) * perf
    canvas.width = Math.max(1, Math.round(innerWidth * renderRatio))
    canvas.height = Math.max(1, Math.round(innerHeight * renderRatio))
    ui.resize(innerWidth, innerHeight, ratio, safe)
  }
  size()
  window.addEventListener('resize', size)
  let core
  try {
    core = (await WebAssembly.instantiate(wasm, {})).instance.exports
  } catch {
    core = fallback
  }
  const input = { buttons: 0, keys: new Set(), joy: { id: null, x: 0, z: 0 } }
  function clear() {
    input.keys.clear()
    input.buttons = 0
    input.joy = { id: null, x: 0, z: 0 }
  }
  const array = (addr, n) => new Float32Array(core.memory.buffer, addr, n)
  let seed = Date.now() >>> 0
  core.start(seed, 0, 0, 0)
  const f = array(core.data(), S.Total),
    piles = array(core.caches(), core.size() * 5),
    balls = array(core.hazards(), 15)
  const game = {
    f,
    piles,
    balls,
    input,
    title: true,
    help: false,
    paused: false,
    record: 0,
    toast: { text: '', life: 0 },
    sound,
  }
  function suspend() {
    background = document.hidden || hostPaused
    clear()
    if (background && !game.title && f[S.Phase] < 5) game.paused = true
    sound.pause(background || game.paused)
  }
  document.addEventListener('visibilitychange', suspend)
  window.addEventListener('blur', clear)
  if (ON_RUN) {
    if (window.parent !== window || location.hostname.endsWith('.run.world')) {
      try {
        const { connect } = await import('./run.js')
        host = connect(
          () => {
            hostPaused = true
            suspend()
          },
          () => {
            hostPaused = false
            suspend()
          },
          (a) => {
            safe = a
            size()
          },
        )
      } catch (e) {
        console.warn('RUN integration unavailable', e)
      }
    }
  } else {
    try {
      host = { storage: window.localStorage }
    } catch {}
  }
  async function readBest() {
    try {
      game.record = Math.max(
        game.record,
        Number(await host?.storage.getItem(key)) || 0,
      )
    } catch {}
  }
  async function saveBest() {
    if (f[S.Bank] <= game.record) return
    game.record = f[S.Bank]
    try {
      await host?.storage.setItem(key, String(f[S.Bank]))
    } catch {}
  }
  readBest()
  const scene = village(await renderer(canvas))
  let time = 0,
    last = 0,
    acc = 0,
    sequence = 0,
    previousFind = -1,
    previousMask = 0
  function begin(retry = false) {
    const camp = retry && f[S.Phase] === 6 && f[S.Bank] > 0
    if (!camp) seed = (Math.random() * 4294967296) >>> 0
    core.start(seed, camp ? 1 : 0, camp ? f[S.Bank] : 0, 0)
    clear()
    scene.reset()
    game.title = game.help = game.paused = false
    game.toast.life = 0
    sequence = previousMask = 0
    previousFind = -1
    acc = 0
    sound.pause(false)
  }
  const toast = (text, bad = false, life = 1.74) =>
    (game.toast = { text, bad, life })
  function event() {
    const ev = f[S.Event],
      i = f[S.Last],
      item = piles[i * 5 + 2]
    if (i >= 0 && i !== previousFind) {
      previousFind = i
      scene.spray(piles[i * 5], piles[i * 5 + 1], 37)
      scene.spray(piles[i * 5], piles[i * 5 + 1], 13, 3, 0.84)
      if (f[S.Phase] < 5) {
        let reward = itemNames[item] + '  +' + f[S.LastGold]
        if (item === 3) reward = 'POTION   •   WAKE ↓'
        if (item === 7) reward = 'MITTEN   •   +1 ♥   •   QUIET'
        if (f[S.Mask] !== previousMask)
          reward =
            ['', 'MARKET', 'LAKE', 'PINES'][piles[i * 5 + 4]] +
            ' SEAL   +' +
            f[S.LastGold]
        toast(reward)
      }
      previousMask = f[S.Mask]
    }
    if (sequence === f[S.Seq]) return
    sequence = f[S.Seq]
    sound.cue(ev, item)
    switch (ev) {
      case 3:
        scene.spray(f[S.GX], f[S.GZ], 48, 0, 1.46)
        scene.kick()
        toast(item === 10 ? 'SLEEPER!   +450    RUN!' : 'RUN!', true)
        break
      case 4:
        scene.kick()
        toast('OUCH!   −1 ♥', true, 1)
        break
      case 5:
        scene.spray(4.29, 15.5, 43, 3, 1.24)
        toast('SLED   •   CHECKPOINT', false, 2.1)
        saveBest()
        break
      case 6:
        saveBest()
        break
      case 8:
        scene.spray(f[S.X], f[S.Z], 11, 0, 0.536)
        break
      case 9:
        scene.spray(f[S.X], f[S.Z], 16, 2, 0.74)
        break
      case 10:
        toast('FIND ALL 3 SEALS', true)
        break
      case 11:
        toast('HE’S ASLEEP')
        break
      case 12:
        toast('GET CLOSER TO A  ?', false, 1)
        break
    }
  }
  function act(id) {
    sound.unlock()
    if (id === 'sound') {
      sound.toggle()
      sound.cue(0)
      return
    }
    if (id === 'help') {
      game.help = true
      return
    }
    if (id === 'back') {
      game.help = false
      return
    }
    if (id === 'start' || id === 'retry') {
      begin(id === 'retry')
      sound.cue(0)
      return
    }
    if (id === 'home') {
      begin()
      game.title = true
      return
    }
    if (
      (id === 'pause' || id === 'resume') &&
      !game.title &&
      f[S.Phase] !== 5 &&
      f[S.Phase] !== 6
    ) {
      game.paused = !game.paused
      clear()
      sound.pause(game.paused)
      return
    }
    if (game.title || game.paused) return
    if (f[S.Phase] >= 7) {
      if (id === 'yes' || id === 'no') {
        core.choose(id === 'yes' ? 1 : 0)
        event()
        clear()
      }
    } else input.buttons |= { dig: 1, dash: 2, jump: 4 }[id] || 0
  }
  const actions = {
    KeyE: 'dig',
    KeyX: 'dig',
    ShiftLeft: 'dash',
    ShiftRight: 'dash',
    Space: 'jump',
    KeyM: 'sound',
    KeyP: 'pause',
    Escape: 'pause',
  }
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return
    if (e.code.startsWith('Arrow') || e.code in actions || e.code === 'Enter')
      e.preventDefault()
    if (e.repeat) return
    input.keys.add(e.code)
    if (game.help) {
      if (e.code === 'Escape' || e.code === 'Enter') act('back')
      return
    }
    if (e.code === 'Enter') {
      if (game.paused) act('resume')
      else if (game.title) act('start')
      else if (f[S.Phase] === 5 || f[S.Phase] === 6) act('retry')
      else if (f[S.Phase] >= 7) act('yes')
      return
    }
    if (f[S.Phase] >= 7 && !game.paused) {
      if (e.code === 'Digit1') act('no')
      if (e.code === 'Digit2') act('yes')
    }
    if (actions[e.code]) act(actions[e.code])
  })
  window.addEventListener('keyup', (e) => input.keys.delete(e.code))
  function move(e) {
    const s = ui.stick,
      j = input.joy
    if (j.id !== e.pointerId) return
    let dx = e.clientX / ui.scale - s.x,
      dz = e.clientY / ui.scale - s.y
    const divisor = Math.max(s.r * 0.594, Math.hypot(dx, dz))
    j.x = dx / divisor
    j.z = dz / divisor
  }
  panel.addEventListener('pointerdown', (e) => {
    e.preventDefault()
    panel.setPointerCapture(e.pointerId)
    const x = e.clientX / ui.scale,
      y = e.clientY / ui.scale
    const id = ui.hit(x, y)
    if (id === 'joy' && !game.title && !game.paused && f[S.Phase] < 5) {
      input.joy.id = e.pointerId
      move(e)
    } else if (id) act(id)
  })
  panel.addEventListener('pointermove', move)
  function lift(e) {
    if (e.pointerId === input.joy.id) input.joy = { x: 0, z: 0, id: null }
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
    panel.addEventListener(name, lift)
  panel.addEventListener('contextmenu', (e) => e.preventDefault())
  const is = (a, b) => Number(input.keys.has(a) || input.keys.has(b))
  const step = 1 / 90
  let first = true,
    slow = 0
  function frame(now) {
    const delta = last ? Math.max(0, (now - last) * 0.001) : 0.016
    const dt = Math.min(0.102, delta)
    last = now
    if (!background) {
      if (!game.paused) {
        time += dt
        game.toast.life -= dt
        if (!game.title && f[S.Phase] < 5) {
          const x =
            is('ArrowRight', 'KeyD') - is('ArrowLeft', 'KeyA') + input.joy.x
          const z =
            is('ArrowDown', 'KeyS') - is('ArrowUp', 'KeyW') + input.joy.z
          acc += dt
          while (acc >= step && f[S.Phase] < 5) {
            core.step(step, x, z, input.buttons)
            input.buttons = 0
            acc -= step
            event()
          }
        }
        sound.tick(game)
      }
      const world = scene.frame(game, ui.w, ui.h, game.paused ? 0 : dt, time)
      ui.draw(game, world, time)
      if (first) {
        first = false
        loading.hidden = true
        host?.ready?.().catch(() => {})
      }
      if (delta > 0.046) slow++
      else slow = Math.max(0, slow - 1)
      if (slow > 30 && perf > 0.7) {
        perf *= 0.8
        size()
        slow = 0
      }
    }
    requestAnimationFrame(frame)
  }
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    loading.hidden = false
    loading.innerText = 'Restoring the village…'
  })
  canvas.addEventListener('webglcontextrestored', () => location.reload())
  window.addEventListener('error', (e) => showError(e.message))
  requestAnimationFrame(frame)
}
function showError(e) {
  loading.hidden = false
  loading.innerText = 'Could not load the village. ' + String(e)
  console.error(e)
}
play().catch(showError)
