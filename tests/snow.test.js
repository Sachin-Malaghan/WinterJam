import { S } from '../src/fields.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import * as js from '../src/fallback.js'
const bytes = await readFile(new URL('../assets/snow.wasm', import.meta.url))
const wasm = (await WebAssembly.instantiate(bytes, {})).instance.exports
const dt = 1 / 90
function runner(m, checkpoint = false, seed = 227) {
  m.start(seed, checkpoint ? 1 : 0, 600, 0)
  const f = new Float32Array(m.memory.buffer, m.data(), S.Total)
  const piles = new Float32Array(m.memory.buffer, m.caches(), m.size() * 5)
  function wait(n) {
    for (let i = 0; i < n; i++) m.step(dt, 0, 0, 0)
  }
  function go(x, z) {
    for (let i = 0; i < 950; i++) {
      let dx = x - f[S.X],
        dz = z - f[S.Z]
      if (Math.hypot(dx, dz) < 0.25) return
      m.step(dt, dx * 4, dz * 4, 0)
    }
    assert.fail(
      'Could not reach ' +
        [x, z] +
        ' from ' +
        [f[S.X], f[S.Z]] +
        ' in mode ' +
        f[S.Phase],
    )
  }
  function dig(index) {
    if (index !== 0) go(piles[5 * index], piles[5 * index + 1] - 0.22)
    wait(20)
    assert.equal(f[S.Near], index)
    m.step(dt, 0, 0, 1)
    wait(67)
  }
  function bridge(risk = true) {
    dig(0)
    assert.equal(f[S.Carry], 1)
    dig(1)
    assert.equal(f[S.Phase], 7)
    assert.equal(f[S.Wake], 64)
    m.choose(+risk)
    assert.equal(f[S.Chasing], +risk)
    go(1.8, 5.78)
    go(1.8, 12.87)
    go(3.62, 15.2)
    assert.equal(f[S.Phase], 3)
    assert.equal(f[S.Bank], risk ? 600 : 100)
  }
  function vault() {
    dig(2)
    dig(7)
    dig(12)
    assert.equal(f[S.Mask], 7)
    dig(17)
    assert.equal(f[S.Phase], 8)
  }
  return { m, f, piles, go, wait, dig, bridge, vault }
}
for (let [name, mod] of [
  ['WebAssembly', wasm],
  ['JavaScript fallback', js],
]) {
  test(
    name + ' | ring the bell, collect all seals and escape with the crown',
    () => {
      const { f, bridge, vault, go } = runner(mod)
      bridge()
      vault()
      mod.choose(1)
      assert.equal(f[S.Phase], 4)
      go(3.54, 78.37)
      for (let i = 0; i < 38; i++) mod.step(dt, 0, 1, 0)
      assert.equal(f[S.Phase], 5)
      assert.equal(f[S.Bank], 2350)
    },
  )
  test(name + ' | sneak to camp, open the vault and cash out', () => {
    const { f, bridge, vault } = runner(mod)
    bridge(false)
    vault()
    mod.choose(0)
    assert.equal(f[S.Phase], 5)
    assert.equal(f[S.Bank], 850)
  })
  test(name + ' | the sleeping gremlin catches an idle explorer', () => {
    const { dig, wait, f } = runner(mod)
    dig(0)
    dig(1)
    mod.choose(1)
    wait(1300)
    assert.equal(f[S.Phase], 6)
    assert.equal(f[S.Hearts], 0)
  })
  test(name + ' | checkpoint, vault lock, dash cooldown and jump', () => {
    const { f, dig, wait } = runner(mod, true)
    assert.equal(f[S.Carry], 1)
    assert.equal(f[S.Bank], 600)
    mod.step(dt, 1, 0, 2)
    assert.ok(f[S.Stamina] > 2)
    wait(40)
    mod.step(dt, 1, 0, 2)
    assert.equal(f[S.Dash], 0)
    mod.step(dt, 0, 0, 4)
    assert.ok(f[S.Jump] > 0)
    wait(70)
    dig(17)
    assert.equal(f[S.Event], 10)
    assert.equal(f[S.Phase], 3)
  })
  test(
    name + ' | all caches are reachable and each district has a sleeper',
    () => {
      for (let seed = 0; seed < 50; seed++) {
        const { piles } = runner(mod, true, seed)
        assert.equal(piles.length, 90)
        for (let zone = 1; zone <= 3; zone++) {
          let traps = 0
          for (let i = 0; i < piles.length; i += 5) {
            assert.ok(Math.abs(piles[i]) < 6.1)
            if (piles[i + 4] === zone && piles[i + 2] === 10) traps++
          }
          assert.equal(traps, 1)
        }
      }
    },
  )
}
test('both backends give the same loot, locations and game state', () => {
  const a = runner(js),
    b = runner(wasm)
  assert.deepEqual(a.piles, b.piles)
  a.bridge()
  b.bridge()
  a.vault()
  b.vault()
  for (let i = 0; i < 47; i++)
    assert.ok(Math.abs(a.f[i] - b.f[i]) < 0.001, 'Mismatch at field ' + i)
})
