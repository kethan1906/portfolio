import * as THREE from 'three'

/** Everything in the block world is made of boxes. A Build collects boxes and merges them into two meshes: solid and glowing. */
export type Color = string

type Box = { p: [number, number, number]; s: [number, number, number]; c: THREE.Color; glow: boolean }

let seed = 7
/** Small seeded random generator, so every build looks the same on every visit. */
export const rnd = () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
export const reseed = (n: number) => { seed = n }

export class Build {
  boxes: Box[] = []

  /** Adds a box from its lowest corner (x, y, z) with a size (w, h, d). */
  box(x: number, y: number, z: number, w: number, h: number, d: number, color: Color, glow = false) {
    this.boxes.push({ p: [x, y, z], s: [w, h, d], c: new THREE.Color(color), glow })
    return this
  }

  /** Fills an area with unit blocks that pick between a few shades, like laid stone or planks. */
  blocks(x: number, y: number, z: number, w: number, h: number, d: number, colors: Color[]) {
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) for (let k = 0; k < d; k++) {
      const hidden = i > 0 && i < w - 1 && j > 0 && j < h - 1 && k > 0 && k < d - 1
      if (!hidden) this.box(x + i, y + j, z + k, 1, 1, 1, colors[Math.floor(rnd() * colors.length)])
    }
    return this
  }

  /** Copies another build into this one at an offset. */
  add(other: Build, x: number, y: number, z: number) {
    for (const b of other.boxes) this.boxes.push({ ...b, p: [b.p[0] + x, b.p[1] + y, b.p[2] + z] })
    return this
  }

  toGroup(): THREE.Group {
    const g = new THREE.Group()
    const solid = mesh(this.boxes.filter((b) => !b.glow), solidMaterial())
    const glow = mesh(this.boxes.filter((b) => b.glow), glowMaterial())
    if (solid) { solid.castShadow = solid.receiveShadow = true; g.add(solid) }
    if (glow) g.add(glow)
    return g
  }
}

const FACES: { n: number[]; v: number[][]; uv: [number, number] }[] = [
  { n: [1, 0, 0], v: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], uv: [2, 1] },
  { n: [-1, 0, 0], v: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], uv: [2, 1] },
  { n: [0, 1, 0], v: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], uv: [0, 2] },
  { n: [0, -1, 0], v: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], uv: [0, 2] },
  { n: [0, 0, 1], v: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], uv: [0, 1] },
  { n: [0, 0, -1], v: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], uv: [0, 1] },
]

function mesh(boxes: Box[], material: THREE.Material) {
  if (!boxes.length) return null
  const n = boxes.length * 24
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3), uv = new Float32Array(n * 2)
  const idx = new Uint32Array(boxes.length * 36)
  let v = 0, i = 0
  for (const b of boxes) {
    const ou = Math.floor(rnd() * 16) / 16, ov = Math.floor(rnd() * 16) / 16
    for (const f of FACES) {
      const start = v
      for (let k = 0; k < 4; k++) {
        const c = f.v[k]
        for (let a = 0; a < 3; a++) {
          pos[v * 3 + a] = b.p[a] + c[a] * b.s[a]
          nor[v * 3 + a] = f.n[a]
        }
        col[v * 3] = b.c.r; col[v * 3 + 1] = b.c.g; col[v * 3 + 2] = b.c.b
        uv[v * 2] = ou + c[f.uv[0]] * b.s[f.uv[0]]
        uv[v * 2 + 1] = ov + c[f.uv[1]] * b.s[f.uv[1]]
        v++
      }
      idx.set([start, start + 1, start + 2, start, start + 2, start + 3], i); i += 6
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3))
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  g.setIndex(new THREE.BufferAttribute(idx, 1))
  return new THREE.Mesh(g, material)
}

let grain: THREE.DataTexture | null = null
/** A 16 by 16 grey noise tile gives every surface a pixel texture without any image files. */
function grainTexture() {
  if (grain) return grain
  let s = 99
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  const data = new Uint8Array(16 * 16 * 4)
  for (let i = 0; i < 256; i++) {
    const level = [255, 246, 236, 222][Math.floor(r() * r() * 4 + r() * 0.9)] ?? 222
    data.set([level, level, level, 255], i * 4)
  }
  grain = new THREE.DataTexture(data, 16, 16)
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping
  grain.magFilter = THREE.NearestFilter
  grain.minFilter = THREE.LinearMipmapLinearFilter
  grain.generateMipmaps = true
  grain.colorSpace = THREE.SRGBColorSpace
  grain.needsUpdate = true
  return grain
}
let solidMat: THREE.MeshLambertMaterial | null = null
let glowMat: THREE.MeshBasicMaterial | null = null
const solidMaterial = () => (solidMat ??= new THREE.MeshLambertMaterial({ vertexColors: true, map: grainTexture() }))
const glowMaterial = () => (glowMat ??= new THREE.MeshBasicMaterial({ vertexColors: true, map: grainTexture() }))

export function addLights(scene: THREE.Scene, reach = 18) {
  const sky = new THREE.HemisphereLight('#dff1ff', '#8a6a4c', 1.55)
  const sun = new THREE.DirectionalLight('#ffe9c4', 2.5)
  sun.position.set(6, 26, 16)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.03
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 70 })
  scene.add(sky, sun, sun.target)
  return { sky, sun }
}
