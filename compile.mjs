// The checked-in binary and fallback allow ordinary builds without a C++ toolchain.
import { execFileSync } from 'node:child_process'
import { mkdir, unlink } from 'node:fs/promises'
const target = 'assets/snow.wasm'
const object = 'build/snow.o'
await mkdir('build', { recursive: true })
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit' })
const zig = process.env.ZIG
const cc = [
  '-cc1',
  '-triple',
  'wasm32-unknown-unknown',
  '-emit-obj',
  '-std=c++17',
  '-O2',
  '-ffreestanding',
  '-o',
  object,
  'src/snow.cpp',
]
const ld = ['--no-entry', '--export-dynamic', '-o', target, object]
if (zig) {
  run(zig, ['clang', ...cc])
  run(zig, ['wasm-ld', ...ld])
} else {
  run('clang', cc)
  run('wasm-ld', ld)
}
await unlink(object)
run(process.execPath, [
  'node_modules/binaryen/bin/wasm2js',
  target,
  '-o',
  'src/fallback.js',
])
