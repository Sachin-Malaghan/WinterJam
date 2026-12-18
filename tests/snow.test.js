import { S } from '../src/fields.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import * as js from '../src/fallback.js'
const bytes = await readFile(new URL('../assets/snow.wasm', import.meta.url))
const wasm = (await WebAssembly.instantiate(bytes, {})).instance.exports
const dt = 1 / 90
function play(m, seed = 99) {
  m.start(seed, 820, 0, 0)
  const data = new Float32Array(m.memory.buffer, m.data(), S.Total)
  const piles = new Float32Array(m.memory.buffer, m.caches(), m.size() * 4)
  const list = () =>
    Array.from({ length: m.size() }, (_, i) =>
      Array.from(piles.subarray(i * 4, i * 4 + 4)),
    )
  const nearby = () => list().filter(([x, z]) => Math.hypot(x, z) < 11.5)
  function go(x, z) {
    for (let i = 0; i < 1400; i++) {
      const dx = x - data[S.X],
        dz = z - data[S.Z]
      if (Math.hypot(dx, dz) < 0.18) return
      m.step(dt, dx * 5, dz * 5, 0)
    }
    assert.fail('blocked ' + [x, z] + ' at ' + [data[S.X], data[S.Z]])
  }
  function wait(frames) {
    for (let i = 0; i < frames; i++) m.step(dt, 0, 0, 0)
  }
  function ghost() {
    const [x, z] = nearby().find((p) => p[2] === 10)
    if (z < -7) go(-2.6, -4.5)
    go(x, z)
    assert.equal(data[S.Chasing], 1)
    assert.equal(data[S.Home], 0)
  }
  function home() {
    if (data[S.Z] < -7) go(-2.63, -4.37)
    go(0, 0)
    wait(24)
    assert.equal(data[S.Home], 1)
    assert.equal(data[S.Chasing], 0)
  }
  function loot() {
    const [x, z] = nearby().find((p) => p[2] !== 10 && Math.abs(p[0]) > 7)
    go(x * 0.84, z)
    wait(20)
    m.step(dt, 0, 0, 1)
    wait(60)
    assert.ok(data[S.Pack] > 0)
    assert.equal(data[S.Count], 1)
  }
  return { data, list, go, wait, ghost, home, loot, nearby }
}
for (const [name, m] of [
  ['WebAssembly', wasm],
  ['JS fallback', js],
]) {
  test(
    name + ' | 143 different sites, all districts open, one central refuge',
    () => {
      const { list, nearby } = play(m)
      assert.equal(m.span(), 120)
      assert.equal(m.size(), 143)
      assert.ok(m.buildingCount() > 100)
      const origins = new Set()
      for (let seed = 1; seed < 41; seed++) {
        m.start(seed, 0, 0, 0)
        for (const [x, z] of list())
          assert.ok(Math.hypot(x, z) > m.radius() + 2.5)
        const haunts = nearby().filter((r) => r[2] === 10)
        assert.equal(haunts.length, 1)
        origins.add(
          Math.sign(Math.round(haunts[0][0] / 5)) * 2 +
            Math.sign(Math.round(haunts[0][1] / 5)) * 4,
        )
      }
      assert.equal(origins.size, 4)
    },
  )
  test(
    name +
      ' | escape ten times with no reset, no time limit and no second refuge',
    () => {
      const { data, ghost, home, wait, list } = play(m)
      for (let i = 0; i < 10; i++) {
        const before = list(),
          bank = data[S.Bank]
        ghost()
        wait(i === 0 ? 1800 : 40)
        assert.equal(data[S.Chasing], 1)
        assert.equal(data[S.Escapes], i)
        assert.equal(data[S.Bank], bank)
        if (i === 0) assert.ok(data[S.Hits] >= 3)
        home()
        assert.equal(data[S.Escapes], i + 1)
        assert.ok(data[S.Bank] > bank)
        assert.notDeepEqual(before, list())
        assert.ok(data[S.Time] > i)
      }
    },
  )
  test(name + ' | digging, peaceful deposit and saved collection', () => {
    const { data, loot, home } = play(m)
    loot()
    const total = 820 + data[S.Pack],
      book = data[S.Collections]
    assert.ok(book > 0)
    home()
    assert.equal(data[S.Escapes], 0)
    assert.equal(data[S.Bank], total)
    assert.equal(data[S.Pack], 0)
    m.start(337, total, 7, book)
    assert.equal(data[S.Bank], total)
    assert.equal(data[S.Escapes], 7)
    assert.equal(data[S.Collections], book)
  })
  test(name + ' | a hit costs only bag loot and the chase continues', () => {
    const { data, ghost, wait, home } = play(m)
    ghost()
    data[S.Pack] = 500
    wait(180)
    assert.equal(data[S.Hits], 1)
    assert.equal(data[S.Bank], 820)
    assert.equal(data[S.Pack], 400)
    assert.equal(data[S.Chasing], 1)
    home()
    assert.equal(data[S.Bank], 1370)
  })
  test(name + ' | no world-edge walls, no phantom escape at a seam', () => {
    for (const sign of [-1, 1]) {
      const { go, data } = play(m)
      go(sign * 65, 0)
      assert.equal(data[S.Home], 0)
      go(sign * 121, 0)
      assert.equal(data[S.Home], 1)
      go(sign * 121, sign * 65)
      assert.equal(data[S.Home], 0)
      go(sign * 121, sign * 120)
      assert.equal(data[S.Home], 1)
    }
  })
  test(
    name +
      ' | jump and dash cooldown, then direct approach around the central tree',
    () => {
      const { data, wait } = play(m)
      m.step(dt, 0, -1, 2)
      assert.ok(data[S.Stamina] > 1.8)
      wait(40)
      m.step(dt, 0, -1, 2)
      assert.equal(data[S.Dash], 0)
      m.step(dt, 0, -1, 4)
      assert.ok(data[S.Jump] > 0.6)
      for (let i = 0; i < 240; i++) m.step(dt, 0, -1, 0)
      assert.ok(data[S.Z] < -10)
    },
  )
}
test('backends agree on loot, pursuit, safe return and field layout', () => {
  const a = play(js, 500),
    b = play(wasm, 500)
  assert.deepEqual(a.list(), b.list())
  for (let p of [a, b]) {
    p.ghost()
    p.wait(180)
    p.home()
  }
  for (let i = 0; i < S.Total; i++)
    assert.ok(Math.abs(a.data[i] - b.data[i]) < 0.002, 'field ' + i)
})
