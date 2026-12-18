import { build, context } from 'esbuild'
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises'
const template = await readFile('index.template.html', 'utf8')
await mkdir('dist', { recursive: true })
const matrixLicense = await readFile(
  'node_modules/gl-matrix/LICENSE.md',
  'utf8',
)
await copyFile(
  'node_modules/@series-inc/rundot-game-sdk/LICENSE.md',
  'dist/RUN-SDK-LICENSE.md',
)
await copyFile('node_modules/gl-matrix/LICENSE.md', 'dist/GL-MATRIX-LICENSE.md')
const options = {
  bundle: true,
  minify: true,
  target: 'es2022',
  legalComments: 'inline',
  charset: 'utf8',
}
const game = {
  ...options,
  entryPoints: ['src/main.js'],
  loader: { '.wasm': 'binary', '.gz': 'binary' },
  external: ['./run.js'],
}
const run = { ...game, define: { ON_RUN: 'true' }, outfile: 'dist/game.js' }
await build({
  ...options,
  format: 'esm',
  entryPoints: ['src/run.js'],
  outfile: 'dist/run.js',
})
await build(run)
await writeFile(
  'dist/index.html',
  template.replace('<!--GAME-->', '<script src="./game.js"></script>'),
)
const standalone = await build({
  ...game,
  define: { ON_RUN: 'false' },
  write: false,
})
const body = standalone.outputFiles[0].text.replaceAll(
  /<\/script/gi,
  '<\\/script',
)
await writeFile(
  'Dont-Wake-the-Snow.html',
  template.replace(
    '<!--GAME-->',
    () =>
      '<!-- gl-matrix\n' + matrixLicense + '-->\n<script>' + body + '</script>',
  ),
)
if (process.argv.includes('--serve')) {
  const ctx = await context(run)
  const { port } = await ctx.serve({
    host: '127.0.0.1',
    port: 5173,
    servedir: 'dist',
  })
  console.log('Local game at http://127.0.0.1:' + port)
}
