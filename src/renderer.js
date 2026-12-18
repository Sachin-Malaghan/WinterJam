import { cityShaders } from './ground.js'
import { mat4, vec3 } from 'gl-matrix'
import geometry from '../assets/models.gz'
import info from '../assets/index.json'

// The film's pose library stores groups of instances. Each record has a
// column-major local matrix, RGB and a material selector, all float32.
export async function renderer(canvas) {
  const gl = canvas.getContext('webgl2', {
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  })
  if (!gl)
    throw Error(
      'This adventure needs WebGL 2. Enable hardware acceleration or try another browser.',
    )
  const binary = await new Response(
    new Blob([geometry]).stream().pipeThrough(new DecompressionStream('gzip')),
  ).arrayBuffer()
  function program(vs, fs) {
    const p = gl.createProgram()
    for (const [type, src] of [
      [gl.VERTEX_SHADER, vs],
      [gl.FRAGMENT_SHADER, fs],
    ]) {
      let s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(s))
      gl.attachShader(p, s)
      gl.deleteShader(s)
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(p))
    const loc = {}
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const name = gl.getActiveUniform(p, i).name
      loc[name] = gl.getUniformLocation(p, name)
    }
    return { p, ...loc }
  }
  // Material identifiers must stay exact across a triangle, including on mobile GPUs.
  const { vs: vertex, fs: fragment } = cityShaders(info)
  const depth = program(
    vertex,
    '#version 300 es\nprecision highp float;void main(){}',
  )
  // Give the explorer priority over the floating ghost in the camera pass.
  // The light pass still uses true world positions for contact shadows.
  const surface = program(
    vertex.replace(
      'gl_Position=vp*vec4(P,1);',
      'gl_Position=vp*vec4(P,1); if(town && tint.a>=32.)gl_Position.z-=.19;',
    ),
    fragment,
  )
  const atlas = gl.createTexture(),
    fbo = gl.createFramebuffer()
  const size = gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 2048 ? 2048 : 1024
  gl.bindTexture(gl.TEXTURE_2D, atlas)
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, size, size)
  for (let [k, v] of [
    [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE],
    [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
  ])
    gl.texParameteri(gl.TEXTURE_2D, k, v)
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.DEPTH_ATTACHMENT,
    gl.TEXTURE_2D,
    atlas,
    0,
  )
  gl.drawBuffers([gl.NONE])
  gl.readBuffer(gl.NONE)
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
    throw Error('Shadow buffer unavailable')
  gl.enable(gl.DEPTH_TEST)
  const meshes = {},
    models = {}
  for (const [name, [verts, indices]] of Object.entries(info.meshes)) {
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array(binary, ...verts),
      gl.STATIC_DRAW,
    )
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint32Array(binary, ...indices),
      gl.STATIC_DRAW,
    )
    const instances = gl.createBuffer()
    for (let n = 0; n < 7; n++) {
      if (n === 2) gl.bindBuffer(gl.ARRAY_BUFFER, instances)
      gl.enableVertexAttribArray(n)
      gl.vertexAttribPointer(
        n,
        n < 2 ? 3 : 4,
        gl.FLOAT,
        false,
        n < 2 ? 24 : 80,
        n < 2 ? n * 12 : (n - 2) * 16,
      )
      if (n >= 2) gl.vertexAttribDivisor(n, 1)
    }
    const capacity = (info.models.world[name]?.[1] || 0) + 20 * 1500
    meshes[name] = {
      vao,
      instances,
      count: indices[1],
      buffer: new Float32Array(capacity),
      n: 0,
    }
  }
  const groups = Object.values(meshes)
  for (const [key, model] of Object.entries(info.models)) {
    models[key] = Object.entries(model).map(([name, range]) => ({
      mesh: meshes[name],
      a: new Float32Array(binary, ...range),
    }))
  }
  const sun = vec3.normalize([], [0.846, 1, 0.515])
  const projection = mat4.create(),
    view = mat4.create(),
    light = mat4.create(),
    vp = mat4.create()
  const pivot = mat4.create()
  mat4.translate(pivot, pivot, [5.02, 0, -5.93])
  mat4.rotateY(pivot, pivot, -0.14)
  mat4.translate(pivot, pivot, [0, 4.296, 1.694])
  const inv = mat4.invert([], pivot),
    spin = mat4.create()
  let title = false,
    heroX = 0,
    heroZ = 0
  function prepare(cx, cz, hw, hh, t, showTitle, x, z) {
    title = showTitle
    heroX = x
    heroZ = z
    for (const m of groups) m.n = 0
    const center = [cx, 0, cz],
      up = [0, 1, 0]
    mat4.lookAt(view, [cx, 0.618 * 48, cz + 0.7862 * 48], center, up)
    mat4.ortho(projection, -hw, hw, -hh, hh, 0.01, 130)
    mat4.multiply(vp, projection, view)
    const anchor = [Math.round(cx * 4) / 4, 1, Math.round(cz * 4) / 4]
    mat4.lookAt(light, vec3.scaleAndAdd([], anchor, sun, 62), anchor, up)
    const range = Math.max(17, hh * 1.9, hw + 2)
    mat4.ortho(projection, -range, range, -range, range, 0.01, 135)
    mat4.multiply(light, projection, light)
    add('land', Math.round(cx), 0, Math.round(cz))
    if (!title) return
    for (const { mesh: m, a } of models.world) {
      for (let i = 0; i < a.length; i += 20) {
        if (
          a[i + 19] !== 7 &&
          (Math.abs(a[i + 12] - cx) > hw + 5 ||
            Math.abs((a[i + 14] - cz) * 0.618 - a[i + 13] * 0.7862) > hh + 4.2)
        )
          continue
        m.buffer.set(a.subarray(i, i + 20), m.n)
        m.n += 20
      }
    }
    if (cz < 16) {
      mat4.rotateZ(spin, pivot, -0.483 * t)
      mat4.multiply(spin, spin, inv)
      add('blades', 0, 0, 0, 0, 1, spin)
    }
  }
  function add(
    id,
    x = 0,
    y = 0,
    z = 0,
    yaw = 0,
    scale = 1,
    matrix = null,
    coat = null,
  ) {
    const c = Math.cos(yaw) * scale,
      s = Math.sin(yaw) * scale
    const sceneryFlag = /^(idle|run|cheer|dig)/.test(id)
      ? 32
      : id.startsWith('lot') || id === 'sails' || id === 'square'
        ? 16
        : 0
    for (const { mesh: m, a } of models[id]) {
      if (m.n + a.length > m.buffer.length) {
        const next = new Float32Array(2 * (m.n + a.length))
        next.set(m.buffer)
        m.buffer = next
      }
      const dst = m.buffer
      for (let i = 0; i < a.length; i += 20) {
        let j = m.n
        m.n += 20
        if (matrix)
          mat4.multiply(dst.subarray(j, j + 16), matrix, a.subarray(i, i + 16))
        else {
          for (let k = 0; k < 16; k += 4) {
            dst[j + k] = c * a[i + k] + s * a[i + k + 2]
            dst[j + k + 1] = scale * a[i + k + 1]
            dst[j + k + 2] = -s * a[i + k] + c * a[i + k + 2]
            dst[j + k + 3] = a[i + k + 3]
          }
          dst[j + 12] += x
          dst[j + 13] += y
          dst[j + 14] += z
        }
        const green =
          Math.abs(a[i + 16] - 0.208) < 0.003 &&
          Math.abs(a[i + 17] - 0.631) < 0.003
        const berry =
          Math.abs(a[i + 16] - 0.741) < 0.003 &&
          Math.abs(a[i + 17] - 0.145) < 0.003
        const tint = coat && (green || berry) ? coat : null
        for (let k = 0; k < 3; k++)
          dst[j + 16 + k] = tint ? tint[k] : a[i + 16 + k]
        dst[j + 19] = a[i + 19] + sceneryFlag
      }
    }
  }
  function pass(p, w, h, matrix) {
    gl.useProgram(p.p)
    gl.uniform1i(p.town, !title)
    if (p.hero) gl.uniform2f(p.hero, heroX, heroZ)
    gl.viewport(0, 0, w, h)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniformMatrix4fv(p.vp, false, matrix)
    for (const m of groups)
      if (m.n) {
        gl.bindVertexArray(m.vao)
        gl.drawElementsInstanced(
          gl.TRIANGLES,
          m.count,
          gl.UNSIGNED_INT,
          0,
          m.n / 20,
        )
      }
  }
  function paint(time, dusk) {
    for (const m of groups)
      if (m.n) {
        gl.bindBuffer(gl.ARRAY_BUFFER, m.instances)
        gl.bufferData(gl.ARRAY_BUFFER, m.buffer, gl.DYNAMIC_DRAW, 0, m.n)
      }
    gl.bindTexture(gl.TEXTURE_2D, null)
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
    gl.enable(gl.POLYGON_OFFSET_FILL)
    gl.polygonOffset(1.5, 2)
    pass(depth, size, size, light)
    gl.disable(gl.POLYGON_OFFSET_FILL)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.bindTexture(gl.TEXTURE_2D, atlas)
    gl.useProgram(surface.p)
    gl.uniformMatrix4fv(surface.light, false, light)
    const fogView = mat4.clone(view)
    fogView[14] += 21
    gl.uniformMatrix4fv(surface.view, false, fogView)
    gl.uniform3fv(surface.sun, sun)
    gl.uniform3f(surface.eye, 0, 920, 1150)
    gl.uniform1f(surface.seconds, time)
    gl.uniform1f(surface.duskiness, dusk)
    pass(surface, canvas.width, canvas.height, vp)
  }
  return { prepare, add, paint }
}
