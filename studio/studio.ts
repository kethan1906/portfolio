/**
 * Renders the still pictures used on the site (project builds, block versions of photos, share image).
 * Run `npm run dev`, then `python studio/render.py`.
 */
import '@fontsource/jersey-15'
import * as THREE from 'three'
import { addLights, Build } from '../src/voxel/kit'
import { getBuild, type BuildName } from '../src/voxel/builds'
import { EXPLORER, makeFigure, PRESENTER, TEAM, type Look } from '../src/voxel/character'
import { createWorld } from '../src/voxel/world'

const load = (u: string) => new Promise<THREE.Texture>((ok, no) => new THREE.TextureLoader().load(u, (t) => { t.colorSpace = THREE.SRGBColorSpace; ok(t) }, undefined, no))

function draw(scene: THREE.Scene, cam: THREE.Camera, w: number, h: number) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
  r.setSize(w, h); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap
  r.render(scene, cam)
  const url = r.domElement.toDataURL('image/png'); r.dispose(); return url
}

/** One project build on its own patch of ground, with a transparent background. */
function build(name: BuildName) {
  const scene = new THREE.Scene(); addLights(scene, 14)
  const g = new Build()
  for (let x = -5; x < 5; x++) for (let z = -4; z < 4; z++) {
    if ((x === -5 || x === 4) && (z === -4 || z === 3)) continue
    g.box(x, -0.35, z, 1, 0.35, 1, ['#76b34a', '#6fab45', '#7dba50'][Math.abs(x * 7 + z * 3) % 3])
    g.box(x, -1.6, z, 1, 1.25, 1, ['#8a5f3c', '#80573a', '#936743'][Math.abs(x * 5 + z * 11) % 3])
    if (Math.abs(x + 0.5) < 4 && Math.abs(z + 0.5) < 3) g.box(x, -2.6 - ((x * x + z) & 1) * 0.6, z, 1, 1.6, 1, '#80848b')
  }
  scene.add(g.toGroup(), getBuild(name).toGroup())
  const w = 960, h = 800, units = 19.5
  const cam = new THREE.OrthographicCamera(-units / 2, units / 2, (units * h) / w / 2, (-units * h) / w / 2, 0.1, 100)
  cam.position.set(17, 17, 27); cam.lookAt(0, 3.3, 0)
  return draw(scene, cam, w, h)
}

const person = (l: Look, x: number, z: number, k: number, y = 0, turn = 0) => { const f = makeFigure(l); f.root.position.set(x, y, z); f.root.scale.setScalar(k); f.root.rotation.y = turn; return f }

/** The Hackfiniti stage photo, rebuilt with blocks from the same viewpoint. */
async function stage() {
  await document.fonts.load('80px "Jersey 15"')
  const cert = await load('/studio/source/hackfiniti-certificate.webp')
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#d9d2ea')
  const { sun, sky } = addLights(scene, 12); sun.position.set(-5, 14, 18); sky.intensity = 1.7; sun.intensity = 2
  const px = (n: number) => (n - 369.5) / 49
  // Wall, projector screen, stage
  const b = new Build().box(-12, -4, -4, 24, 5.4, 0.5, '#5d6f66').box(-12, 1.2, -3.9, 24, 0.3, 0.6, '#1f2226')
  for (let x = -11; x < 11; x++) for (let z = -3; z < 5; z++) b.box(x, -1, z, 1, 1, 1, ['#8f7a63', '#87725c', '#97826b'][Math.abs(x * 3 + z * 5) % 3])
  b.box(-7.7, 0, -1.6, 1.2, 0.2, 1.2, '#eef0f3').box(-7.7, 0.2, -1.6, 1.2, 1.7, 0.18, '#eef0f3')
  scene.add(b.toGroup())
  const c = document.createElement('canvas'); c.width = 512; c.height = 256
  const g = c.getContext('2d')!; g.fillStyle = '#e4deF2'; g.fillRect(0, 0, 512, 256)
  for (let i = 0; i < 90; i++) { g.fillStyle = ['#cfc3e8', '#d9cff0', '#ede8f8'][i % 3]; g.fillRect(Math.floor((i * 97) % 512 / 16) * 16, Math.floor((i * 57) % 256 / 16) * 16, 16 * (1 + (i % 4)), 16) }
  g.fillStyle = '#4a4f9c'; g.textAlign = 'center'; g.font = '86px "Jersey 15"'; g.fillText('HACKFINITI 2025', 256, 74)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshBasicMaterial({ map: t })); screen.position.set(0, 5.5, -3.7); scene.add(screen)

  const K = 1.24
  const crew: [Look, number, number, number, number, number?][] = [
    // People further back
    [{ skin: '#bd8459', hair: '#17120f', hairStyle: 'short', top: '#2a4a86', jacketOver: '#f0f1f4', trousers: '#7a5a3c' }, px(48), -1.9, 1.12, 0, 0.3],
    [{ skin: '#c6906a', hair: '#c9c6c2', hairStyle: 'thin', top: '#cfd3d8', trousers: '#5a5f68', glasses: '#4a3a30' }, px(334), -2.4, 1.24, 0],
    [{ skin: '#b57d57', hair: '#181210', hairStyle: 'long', top: '#b03a63', trousers: '#8f2c50' }, px(447), -2.4, 1.14, 0],
    [{ skin: '#b57d57', hair: '#181210', hairStyle: 'short', top: '#d2b48f', trousers: '#33363d' }, px(556), -2.5, 1.26, 0],
    [{ skin: '#cb9268', hair: '#17120f', hairStyle: 'swept', top: '#c3ab8a', jacketOver: '#dfe7f2', trousers: '#23252b' }, px(716), -1.7, 1.2, 0, -0.35],
  ]
  for (const [l, x, z, k, y, turn] of crew) scene.add(person(l, x, z, k, y, turn).root)
  const boss = person(PRESENTER, px(122), 0.8, K, 0, 0.55); boss.armL.rotation.x = -0.05; boss.armR.rotation.set(-1.25, 0, 0.3); scene.add(boss.root)
  const xs = [270, 392, 503, 612]
  const team = TEAM.map((l, i) => { const f = person(l, px(xs[i]), i === 1 ? 0.1 : 0.5, K * [0.97, 1.01, 0.96, 1.01][i], 0, [-0.15, -0.12, 0, -0.1][i]); scene.add(f.root); return f })
  team[0].armR.rotation.set(-1.05, 0, -0.55)
  team[1].armL.rotation.set(-1.1, 0, 0.35); team[1].armR.rotation.set(-0.9, 0, -0.6)
  team[2].armL.rotation.set(-0.95, 0, 0.35); team[2].armR.rotation.set(-0.95, 0, -0.35)
  const env = new Build().box(-0.85, -0.28, -0.05, 1.7, 0.56, 0.1, '#fbfbf8').box(-0.85, 0.1, 0.05, 1.7, 0.05, 0.02, '#d5d6da').toGroup(); env.position.set(px(318), 2.35, 2.1); env.rotation.z = -0.08; scene.add(env)
  const paper = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.38, 0.08), [0, 1, 2, 3, 4, 5].map((i) => new THREE.MeshBasicMaterial(i === 4 ? { map: pixelate(cert, 34).map } : { color: '#e9e3d2' }))); paper.position.set(px(503), 2.3, 2.05); paper.rotation.z = -0.05; scene.add(paper)
  const cam = new THREE.PerspectiveCamera(21, 739 / 490, 0.1, 100); cam.position.set(0, 4, 28); cam.lookAt(0, 3.35, 0)
  return draw(scene, cam, 1478, 980)
}

/** A certificate reduced to coarse pixels, so the block picture hints at it and the real one stays behind the button. */
function pixelate(t: THREE.Texture, across: number) {
  const img = t.image as HTMLImageElement, c = document.createElement('canvas')
  c.width = across; c.height = Math.round((across * img.height) / img.width)
  const g = c.getContext('2d')!; g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height)
  const p = new THREE.CanvasTexture(c); p.colorSpace = THREE.SRGBColorSpace; p.magFilter = THREE.NearestFilter; p.minFilter = THREE.LinearFilter; p.generateMipmaps = false
  return { map: p, ratio: img.height / img.width }
}

/** A picture in a wooden block frame with gold corners, on a transparent background so it can hang on the page's wall. */
async function framed(path: string) {
  const map = await load(path)
  map.anisotropy = 16
  const img = map.image as HTMLImageElement
  const scene = new THREE.Scene()
  const { sun, sky } = addLights(scene, 12); sun.position.set(-6, 12, 16); sun.intensity = 2; sky.intensity = 1.5; sky.color.set('#ffe9cf')
  const H = 7.4, W = (H * img.width) / img.height, f = 0.46, b = new Build()
  b.box(-W / 2 - f, -H / 2 - f, 0, W + f * 2, f, 0.5, '#5b3a22').box(-W / 2 - f, H / 2, 0, W + f * 2, f, 0.5, '#8a5c34').box(-W / 2 - f, -H / 2, 0, f, H, 0.5, '#7a5230').box(W / 2, -H / 2, 0, f, H, 0.5, '#6b4527')
  // A thin gold line around the picture, and gold corner blocks
  const t = 0.08
  b.box(-W / 2, -H / 2, 0, W, t, 0.42, '#d9b354').box(-W / 2, H / 2 - t, 0, W, t, 0.42, '#f2c75a').box(-W / 2, -H / 2, 0, t, H, 0.42, '#d9b354').box(W / 2 - t, -H / 2, 0, t, H, 0.42, '#d9b354')
  for (const x of [-W / 2 - f, W / 2]) for (const y of [-H / 2 - f, H / 2]) b.box(x - 0.06, y - 0.06, 0, f + 0.12, f + 0.12, 0.62, '#f2c75a')
  scene.add(b.toGroup())
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map })); paper.position.z = 0.12; scene.add(paper)
  const w = W + f * 2 + 0.14, h = H + f * 2 + 0.14
  const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 100); cam.position.set(0, 0, 25); cam.lookAt(0, 0, 0)
  return draw(scene, cam, 1600, Math.round((1600 * h) / w))
}

/** The whole team as a strip, used on the site next to the win. */
function crewStrip() {
  const scene = new THREE.Scene(); addLights(scene, 10)
  TEAM.forEach((l, i) => { const f = person(l, -4.5 + i * 3, 0, 1, 0, 0.25); f.armR.rotation.x = i % 2 ? -0.3 : 0.2; f.armL.rotation.x = i % 2 ? 0.25 : -0.2; scene.add(f.root) })
  const cam = new THREE.PerspectiveCamera(16, 1200 / 480, 0.1, 100); cam.position.set(0, 3.4, 18.5); cam.lookAt(0, 2.25, 0)
  return draw(scene, cam, 1200, 480)
}
function avatar() {
  const scene = new THREE.Scene(); addLights(scene, 8)
  const f = person(EXPLORER, 0, 0, 1, 0, 0.35); f.armR.rotation.set(-0.35, 0, 2.5); scene.add(f.root)
  const cam = new THREE.PerspectiveCamera(16, 0.75, 0.1, 100); cam.position.set(0, 3.4, 20); cam.lookAt(0, 2.45, 0)
  return draw(scene, cam, 720, 960)
}

const w = window as unknown as Record<string, unknown>
w.renderBuild = build; w.renderStage = stage; w.renderFramed = framed; w.renderCrew = crewStrip; w.renderAvatar = avatar
w.renderWorld = (width: number, height: number, night: boolean) => {
  const host = document.getElementById('host')!
  const world = createWorld({ host, still: true, night })
  const url = world.snapshot(width, height); world.dispose(); return url
}
w.ready = true
