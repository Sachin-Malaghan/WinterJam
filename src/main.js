import { S } from './fields.js'
import wasm from '../assets/snow.wasm'
import * as fallback from './fallback.js'
import { renderer } from './renderer.js'
import { village } from './scene.js'
import { hud } from './hud.js'
import { music } from './music.js'
const itemNames = [
  '',
  'GOLDEN BELL',
  'ROYAL CROWN',
  'SPEED POTION',
  'ICE OPAL',
  'FROST KEY',
  'LOST CHEST',
  'SHIELD MITTEN',
  'WISHING STAR',
  'DASH REFILL',
]
const key = 'lantern-square-v1'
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

  core.start(Date.now() >>> 0, 0, 0, 0)
  const f = array(core.data(), S.Total),
    piles = array(core.caches(), core.size() * 4)
  const lots = array(core.buildings(), core.buildingCount() * 6)
  const game = {
    f,
    piles,
    lots,
    span: core.span(),
    radius: core.radius(),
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
    if (background && !game.title) game.paused = true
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

  let started = false
  async function restore() {
    try {
      const data = JSON.parse((await host?.storage.getItem(key)) || 'null')
      if (!data) return
      const score = (n) =>
        Number.isSafeInteger(n) && n >= 0 && n <= 2147483647 ? n : 0
      f[S.Bank] += score(data.gold)
      f[S.Escapes] += score(data.escapes)
      f[S.Collections] |= score(data.book) & 511
      game.record = f[S.Bank]
    } catch {}
  }
  let saving = restore()
  function save() {
    saving = saving.then(async () => {
      game.record = f[S.Bank]
      const data = JSON.stringify({
        gold: f[S.Bank],
        escapes: f[S.Escapes],
        book: f[S.Collections],
      })
      try {
        await host?.storage.setItem(key, data)
      } catch {}
    })
  }
  const scene = village(await renderer(canvas))
  let time = 0,
    last = 0,
    acc = 0,
    sequence = 0
  const toast = (text, bad = false, life = 1.74) =>
    (game.toast = { text, bad, life })
  function event() {
    if (sequence === f[S.Seq]) return
    sequence = f[S.Seq]
    const ev = f[S.Event],
      i = f[S.Last],
      item = piles[i * 4 + 2]
    sound.cue(ev, item)
    const nearest = (a, b) => a - game.span * Math.round((a - b) / game.span)
    const spray = (tint = 0) =>
      scene.spray(
        nearest(piles[i * 4], f[S.X]),
        nearest(piles[i * 4 + 1], f[S.Z]),
        31,
        tint,
      )
    switch (ev) {
      case 2:
        spray()
        spray(3)
        toast(itemNames[item] + '  +' + f[S.LastGold])
        save()
        break
      case 3:
        spray(2)
        scene.kick()
        toast('GHOST!   RUN HOME', true, 1.9)
        break
      case 4:
        scene.kick()
        scene.spray(f[S.X], f[S.Z], 18, 3)
        toast(
          f[S.LastGold] ? 'GHOST STOLE  ' + f[S.LastGold] : 'DASH AWAY!',
          true,
          1.25,
        )
        break
      case 5:
      case 6:
        scene.spray(f[S.X], f[S.Z], 46, 3, 1.24)
        toast(
          'SAFE!   +' + f[S.Bonus] + '    •    ESCAPE ' + f[S.Escapes],
          false,
          2.35,
        )
        save()
        break
      case 8:
        scene.spray(f[S.X], f[S.Z], 11, 0, 0.536)
        break
      case 9:
        scene.spray(f[S.X], f[S.Z], 16, 2, 0.74)
        break
      case 10:
        toast('MITTEN BLOCKED THE GHOST')
        break
      case 11:
        toast('TREASURE BANKED')
        save()
        break
      case 12:
        toast('DIG NEAR A  ?', false, 0.97)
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

    if (id === 'start') {
      game.title = game.paused = game.help = false
      clear()
      if (!started) {
        scene.reset()
        started = true
        toast('EXPLORE   •   DIG AT  ?', false, 3.5)
      }
      sound.pause(false)
      sound.cue(0)
      return
    }
    if (id === 'home') {
      game.paused = false
      game.title = true
      game.continue = true
      clear()
      sound.pause(false)
      return
    }
    if ((id === 'pause' || id === 'resume') && !game.title) {
      game.paused = !game.paused
      clear()
      sound.pause(game.paused)
      return
    }
    if (game.title || game.paused) return
    input.buttons |= { dig: 1, dash: 2, jump: 4 }[id] || 0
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

      return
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
    if (id === 'joy' && !game.title && !game.paused) {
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
        if (!game.title) {
          const x =
            is('ArrowRight', 'KeyD') - is('ArrowLeft', 'KeyA') + input.joy.x
          const z =
            is('ArrowDown', 'KeyS') - is('ArrowUp', 'KeyW') + input.joy.z
          acc += dt
          while (acc >= step) {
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
