import * as THREE from 'three'
import { Build, addLights, reseed, rnd } from './kit'
import { getBuild, tree, type BuildName } from './builds'
import { EXPLORER, makeFigure } from './character'

export type AreaId = 'about' | 'projects' | 'achievements' | 'skills' | 'experience' | 'contact'

/** u is left to right on screen, v is back to front. `side` picks which way the door faces. */
type Spot = { id: AreaId; build: BuildName; u: number; v: number; side: 'x' | 'z'; reach: number; tall: number }
export const SPOTS: Spot[] = [
  { id: 'achievements', build: 'hall', u: 0.5, v: -8.5, side: 'z', reach: 3.2, tall: 10.4 },
  { id: 'skills', build: 'library', u: -11.5, v: -4, side: 'z', reach: 2.9, tall: 7.6 },
  { id: 'projects', build: 'workshop', u: 11.5, v: -5.5, side: 'x', reach: 2.9, tall: 8.6 },
  { id: 'about', build: 'home', u: -8, v: 6.5, side: 'x', reach: 2.9, tall: 7.4 },
  { id: 'experience', build: 'camp', u: 7.5, v: 6.5, side: 'z', reach: 2.6, tall: 5.8 },
  { id: 'contact', build: 'gate', u: 18, v: 1, side: 'z', reach: 2.4, tall: 7.6 },
]
const R2 = Math.SQRT1_2
const toXZ = (u: number, v: number): [number, number] => [Math.round((u + v) * R2), Math.round((v - u) * R2)]
const SPAN = 24

type Cell = { h: number; blocked: boolean; path?: boolean }

export type WorldOptions = {
  host: HTMLElement
  labels?: Partial<Record<AreaId, HTMLElement>>
  /** Text on top of the map that labels must stay clear of. */
  avoid?: () => Iterable<Element>
  onArrive?: (id: AreaId) => void
  onReady?: () => void
  night?: boolean
  still?: boolean
}
export type World = {
  goTo: (id: AreaId) => void
  key: (code: string, down: boolean) => void
  setNight: (night: boolean) => void
  dispose: () => void
  snapshot: (w: number, h: number) => string
}

export function createWorld(o: WorldOptions): World {
  const still = o.still ?? matchMedia('(prefers-reduced-motion: reduce)').matches
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!o.still })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  const canvas = renderer.domElement
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y'
  canvas.setAttribute('aria-hidden', 'true')
  o.host.prepend(canvas)

  const scene = new THREE.Scene()
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200)
  const look = new THREE.Vector3()
  const lights = addLights(scene, 27)
  const lamps = [toXZ(-3.2, 9.6), toXZ(3.4, 9), toXZ(14, 6)].map(([x, z]) => {
    const p = new THREE.PointLight('#ffb35c', 0, 12, 1.6); p.position.set(x, 3.2, z); scene.add(p); return p
  })

  // Ground plan
  const cells = new Map<string, Cell>()
  const at = (x: number, z: number) => cells.get(`${x},${z}`)
  const spots = SPOTS.map((s) => {
    const [x, z] = toXZ(s.u, s.v)
    const d = Math.ceil(s.reach + 1.4)
    return { ...s, x, z, door: s.side === 'x' ? [x + d, z] as const : [x, z + d] as const }
  })
  const wobble = (x: number, z: number) => Math.sin(x * 0.7 + z * 0.3) * 0.05 + Math.sin(z * 0.9 - x * 0.45) * 0.045
  const [px, pz] = toXZ(-17.5, 2.5)
  const edge = (x: number, z: number) => {
    const u = (x - z) * R2, v = (x + z) * R2
    return Math.hypot((u - 0.5) / 23.5, (v + 0.3) / 14.5) + wobble(x, z)
  }
  for (let x = -SPAN; x <= SPAN; x++) for (let z = -SPAN; z <= SPAN; z++) {
    const e = edge(x, z)
    if (e > 1) continue
    const nearBuild = spots.some((s) => Math.abs(x - s.x) < 6 && Math.abs(z - s.z) < 6)
    const hill = !nearBuild && e > 0.62 && Math.sin(x * 0.55) + Math.cos(z * 0.5 + x * 0.2) > 0.75
    const pond = Math.hypot(x - px, (z - pz) * 0.9) < 2.6
    const inside = spots.some((s) => Math.abs(x - s.x) <= 4 && Math.abs(z - s.z) <= (s.side === 'x' ? 4 : 3) && !(x === s.door[0] && z === s.door[1]) && (s.side === 'x' ? Math.abs(x - s.x) <= 3 : true))
    cells.set(`${x},${z}`, { h: pond ? -1 : hill ? 1 : 0, blocked: inside || pond || e > 0.965 })
  }

  const start = toXZ(0, 1.5)
  const NEIGHBOURS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]
  const route = (from: readonly [number, number], to: readonly [number, number]) => {
    const key = (p: readonly [number, number]) => `${p[0]},${p[1]}`
    const prev = new Map<string, readonly [number, number] | null>([[key(from), null]])
    const queue: (readonly [number, number])[] = [from]
    while (queue.length) {
      const c = queue.shift()!
      if (c[0] === to[0] && c[1] === to[1]) {
        const out = []; let p: readonly [number, number] | null | undefined = c
        while (p) { out.push(p); p = prev.get(key(p)) }
        return out.reverse()
      }
      for (const [dx, dz] of NEIGHBOURS) {
        const n: [number, number] = [c[0] + dx, c[1] + dz], cell = at(...n)
        if (!cell || cell.blocked || prev.has(key(n))) continue
        if (dx && dz && (at(c[0] + dx, c[1])?.blocked !== false || at(c[0], c[1] + dz)?.blocked !== false)) continue
        prev.set(key(n), c); queue.push(n)
      }
    }
    return []
  }
  for (const s of spots) for (const [x, z] of route(start, s.door)) {
    for (const [dx, dz] of [[0, 0], [1, 0], [0, 1]]) { const c = at(x + dx, z + dz); if (c && !c.blocked && c.h === 0) c.path = true }
  }

  // Island blocks, grouped in tiles so they can rise one after another
  reseed(4242)
  const tiles = new Map<string, Build>()
  const G = ['#76b34a', '#6fab45', '#7dba50', '#68a340'], P = ['#d9bd86', '#cfb27b', '#e0c691'], D = ['#8a5f3c', '#80573a', '#936743'], S = ['#80848b', '#777b82', '#8a8e95']
  const pick = (a: string[]) => a[Math.floor(rnd() * a.length)]
  const decor: { b: Build; x: number; y: number; z: number }[] = []
  for (const [k, c] of cells) {
    const [x, z] = k.split(',').map(Number)
    const tk = `${Math.floor(x / 4)},${Math.floor(z / 4)}`
    const b = tiles.get(tk) ?? tiles.set(tk, new Build()).get(tk)!
    const e = edge(x, z)
    const deep = Math.max(2, Math.round((1 - e * e) * 9 + rnd() * 2.4))
    b.box(x - 0.5, -deep - 1, z - 0.5, 1, Math.max(1, deep - 1), 1, pick(S))
    if (c.h === -1) { b.box(x - 0.5, -2, z - 0.5, 1, 1.4, 1, '#d9bd86').box(x - 0.5, -0.6, z - 0.5, 1, 0.3, 1, pick(['#58a9cc', '#4f9fc4', '#64b3d4'])); continue }
    b.box(x - 0.5, -2, z - 0.5, 1, 1.65 + c.h, 1, pick(D))
    b.box(x - 0.5, c.h - 0.35, z - 0.5, 1, 0.35, 1, c.path ? pick(P) : pick(G))
    if (c.blocked || c.path) continue
    const r = rnd()
    const clear = spots.every((s) => Math.hypot(x - s.x, z - s.z) > 6.4 && Math.hypot(x - s.door[0], z - s.door[1]) > 2.5)
    const hides = spots.some((s) => { const du = (x - z) * R2 - s.u, dv = (x + z) * R2 - s.v; return Math.abs(du) < 4.6 && dv > 0 && dv < 9 })
    if (r < 0.05) {
      const f = pick(['#f3efe2', '#e8792f', '#f7c544', '#e06a86'])
      b.box(x - 0.06, c.h, z - 0.06, 0.12, 0.45, 0.12, '#4f8f3a').box(x - 0.18, c.h + 0.42, z - 0.18, 0.36, 0.26, 0.36, f)
    } else if (r < 0.14) b.box(x - 0.3, c.h, z - 0.1, 0.14, 0.4, 0.14, '#5b9636').box(x + 0.1, c.h, z + 0.15, 0.14, 0.55, 0.14, '#5b9636')
    else if (r < 0.26 && clear && !hides && e > 0.55 && !decor.some((t) => Math.hypot(t.x - x, t.z - z) < 3.2)) {
      decor.push({ b: tree(Math.floor(rnd() * 3)), x, y: c.h, z }); c.blocked = true
    }
  }
  type Riser = { g: THREE.Object3D; y: number; delay: number; pop: boolean }
  const risers: Riser[] = []
  for (const [k, b] of tiles) {
    const g = b.toGroup(); scene.add(g)
    const [tx, tz] = k.split(',').map(Number)
    risers.push({ g, y: 0, delay: Math.hypot(tx * 4 + 2, tz * 4 + 2) * 0.034, pop: false })
  }
  const place = (b: Build, x: number, y: number, z: number, turn: boolean, delay: number) => {
    const g = b.toGroup(); g.position.set(x, y, z); if (turn) g.rotation.y = Math.PI / 2
    scene.add(g); risers.push({ g, y, delay, pop: true })
  }
  spots.forEach((s, i) => place(getBuild(s.build), s.x, 0, s.z, s.side === 'x', 0.95 + i * 0.1))
  decor.forEach((t, i) => place(t.b, t.x, t.y, t.z, false, 0.8 + (i % 9) * 0.07))
  for (const p of lamps) place(new Build().box(-0.15, 0, -0.15, 0.3, 2.4, 0.3, '#5b3a22').box(-0.35, 2.4, -0.35, 0.7, 0.8, 0.7, '#ffd27a', true).box(-0.42, 3.2, -0.42, 0.84, 0.18, 0.84, '#3a3d42'), p.position.x, 0, p.position.z, false, 1.3)

  // Clouds
  const clouds = [[-25, 9, -14, 1], [4, 13, -27, 1.3], [17, 11, -30, 0.9]].map(([x, y, z, k]) => {
    const g = new Build().box(-3, 0, -1.5, 6, 1, 3, '#ffffff').box(-1.6, 1, -1, 3.4, 0.9, 2, '#ffffff').box(2, -0.1, -1, 2.4, 0.8, 2, '#ffffff').toGroup()
    g.traverse((m) => { if (m instanceof THREE.Mesh) { m.castShadow = m.receiveShadow = false; m.material = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8 }) } })
    g.position.set(x, y, z); g.scale.setScalar(k); scene.add(g); return g
  })

  // Explorer
  const me = makeFigure(EXPLORER)
  me.root.scale.setScalar(0.78)
  me.root.position.set(start[0], 0, start[1])
  me.root.rotation.y = Math.PI / 4
  scene.add(me.root)
  const pos = me.root.position
  let trail: (readonly [number, number])[] = []
  let goal: AreaId | null = null
  let swing = 0
  const keys = new Set<string>()
  const floor = () => at(Math.round(pos.x), Math.round(pos.z))?.h ?? 0
  const free = (x: number, z: number) => { const c = at(Math.round(x), Math.round(z)); return !!c && !c.blocked }

  const goTo = (id: AreaId) => {
    const s = spots.find((q) => q.id === id)!
    goal = id
    trail = route([Math.round(pos.x), Math.round(pos.z)], s.door)
    if (still || !trail.length) { pos.set(s.door[0], 0, s.door[1]); trail = []; arrive() }
  }
  const arrive = () => {
    if (!goal) return
    const s = spots.find((q) => q.id === goal)!
    goal = null
    o.onArrive?.(s.id)
    if (still && follow) look.copy(focus())
    frame()
  }

  // Camera
  let W = 1, H = 1, follow = false
  /** The point a phone camera looks at: beside the explorer, but never so far forward that the back row is cut off. */
  const focus = () => {
    const u = (pos.x - pos.z) * R2, v = Math.min(3, Math.max(-3, (pos.x + pos.z) * R2))
    return new THREE.Vector3((u + v) * R2, 1.5, (v - u) * R2)
  }
  const lay = () => {
    W = o.host.clientWidth || 1; H = o.host.clientHeight || 1
    renderer.setSize(W, H, false)
    follow = W < 760
    if (follow) {
      // Phones follow the explorer, with extra sky above for the tall buildings
      const units = Math.max(25, W / 15.6), h = (units * H) / W
      cam.left = -units / 2; cam.right = units / 2
      cam.top = h * 0.62; cam.bottom = -h * 0.38
    } else {
      // Wide screens place the whole island to the right of the text column
      const column = W >= 1000 ? (W - Math.min(1240, W - 40)) / 2 + 350 : 12
      const room = W - column - 14
      const perPixel = Math.max(49 / room, 33 / H)
      const middle = column + room / 2
      cam.left = -middle * perPixel; cam.right = (W - middle) * perPixel
      cam.top = H * perPixel * 0.54; cam.bottom = -H * perPixel * 0.46
    }
    cam.updateProjectionMatrix()
    if (follow) look.copy(focus())
    else look.set(0.5, 0.5, -0.5)
  }
  const aim = () => {
    const el = 0.6, r = 60
    cam.position.set(look.x + r * Math.cos(el) * R2, look.y + r * Math.sin(el), look.z + r * Math.cos(el) * R2)
    cam.lookAt(look)
  }
  const v3 = new THREE.Vector3()
  // Label sizes and the text to keep clear of, measured when the layout changes
  type Rect = { l: number; t: number; r: number; b: number }
  const sizes = new Map<AreaId, [number, number]>()
  const shift = new Map<AreaId, [number, number]>()
  let blocked: Rect[] = []
  const measure = () => {
    const h = o.host.getBoundingClientRect()
    blocked = [...(o.avoid?.() ?? [])].map((e) => e.getBoundingClientRect()).filter((b) => b.width > 0).map((b) => ({ l: b.left - h.left - 10, t: b.top - h.top - 8, r: b.right - h.left + 10, b: b.bottom - h.top + 8 }))
    for (const s of spots) { const el = o.labels?.[s.id]; if (el) sizes.set(s.id, [el.offsetWidth, el.offsetHeight]) }
  }
  // Possible nudges, nearest first
  const NUDGES: [number, number][] = []
  for (let x = -22; x <= 22; x++) for (let y = -14; y <= 14; y++) NUDGES.push([x * 8, y * 8])
  NUDGES.sort((a, b) => Math.hypot(a[0], a[1] * 1.3) - Math.hypot(b[0], b[1] * 1.3))
  const pin = () => {
    const taken: Rect[] = []
    for (const s of spots) {
      const el = o.labels?.[s.id], size = sizes.get(s.id)
      if (!el || !size) continue
      v3.set(s.x, s.tall, s.z).project(cam)
      const [w, h] = size
      const x = ((v3.x + 1) / 2) * W, y = ((1 - v3.y) / 2) * H
      const off = follow && (x < -30 || x > W + 30)
      if (!off) {
        const cx = Math.min(Math.max(x, w / 2 + 8), W - w / 2 - 8), cy = Math.max(y, h + 6)
        const fits = ([dx, dy]: [number, number]) => {
          const q = { l: cx + dx - w / 2, t: cy + dy - h, r: cx + dx + w / 2, b: cy + dy }
          return q.l >= 6 && q.r <= W - 6 && q.t >= 4 && ![...blocked, ...taken].some((b) => q.l < b.r && q.r > b.l && q.t < b.b && q.b > b.t)
        }
        const last = shift.get(s.id)
        const [dx, dy] = fits([0, 0]) ? [0, 0] : last && fits(last) ? last : NUDGES.find(fits) ?? [0, 0]
        shift.set(s.id, [dx, dy])
        taken.push({ l: cx + dx - w / 2 - 6, t: cy + dy - h - 4, r: cx + dx + w / 2 + 6, b: cy + dy + 2 })
        el.style.transform = `translate(${cx + dx}px, ${cy + dy}px) translate(-50%, -100%)`
      }
      el.style.opacity = shown && !off ? '1' : '0'
      el.style.pointerEvents = shown && !off ? '' : 'none'
    }
  }

  const ease = (t: number) => 1 - Math.pow(1 - t, 3)
  const back = (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2)
  let shown = still
  const rise = (t: number) => {
    let done = true
    for (const r of risers) {
      const k = Math.min(1, Math.max(0, (t - r.delay) / 0.6))
      if (k < 1) done = false
      if (r.pop) r.g.scale.setScalar(Math.max(0.001, back(k)))
      else r.g.position.y = r.y - (1 - ease(k)) * 26
      r.g.visible = k > 0
    }
    me.root.visible = t > 1.5 || still
    return done
  }
  const frame = () => { aim(); renderer.render(scene, cam); pin() }

  let slow = 0
  let raf = 0, last = 0, clock = 0, built = false, visible = true, gone = false
  const tick = (now: number) => {
    raf = 0
    if (gone) return
    const gap = now - last
    // Standing still needs fewer frames, which saves battery
    if (built && !keys.size && !trail.length && gap < 30) { run(); return }
    const dt = Math.min(0.1, gap / 1000 || 0.016); last = now; clock += dt
    // Slow graphics: drop to a lower resolution and freeze the shadows
    if (gap > 45 && gap < 1000 && ++slow === 20) { renderer.setPixelRatio(1); renderer.setSize(W, H, false); if (built) renderer.shadowMap.autoUpdate = false }
    if (!built && rise(clock)) { built = true; if (slow >= 20) { renderer.shadowMap.needsUpdate = true; renderer.shadowMap.autoUpdate = false } shown = true; o.onReady?.() }
    // Walk along the path, or freely with the keyboard
    let mx = 0, mz = 0
    if (keys.size) {
      const u = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0), v = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0)
      mx = (u + v) * R2; mz = (v - u) * R2
    } else if (trail.length) {
      const [tx, tz] = trail[0]
      mx = tx - pos.x; mz = tz - pos.z
      if (Math.hypot(mx, mz) < 0.14) { trail.shift(); if (!trail.length) arrive() }
    }
    const len = Math.hypot(mx, mz)
    if (len > 0.01) {
      const speed = trail.length ? Math.min(9.5 * dt, len) : 7 * dt
      const nx = pos.x + (mx / len) * speed, nz = pos.z + (mz / len) * speed
      if (trail.length || free(nx, nz)) { pos.x = nx; pos.z = nz }
      else if (free(nx, pos.z)) pos.x = nx
      else if (free(pos.x, nz)) pos.z = nz
      let turn = Math.atan2(mx, mz) - me.root.rotation.y
      turn = Math.atan2(Math.sin(turn), Math.cos(turn))
      me.root.rotation.y += turn * Math.min(1, dt * 14)
      swing += dt * 11
      if (keys.size) for (const s of spots) if (Math.hypot(pos.x - s.door[0], pos.z - s.door[1]) < 1.1) { if (near !== s.id) { near = s.id; o.onArrive?.(s.id) } } else if (near === s.id) near = null
    } else swing *= 0.8
    pos.y += (floor() - pos.y) * Math.min(1, dt * 12)
    const sw = Math.sin(swing) * (len > 0.01 ? 0.75 : 0)
    me.legL.rotation.x = sw; me.legR.rotation.x = -sw
    me.armL.rotation.x = -sw * 0.8; me.armR.rotation.x = sw * 0.8 + (built && len <= 0.01 && clock < 6 ? -2.5 + Math.sin(clock * 9) * 0.25 : 0)
    me.head.rotation.y = len > 0.01 ? 0 : Math.sin(clock * 0.8) * 0.25
    clouds.forEach((c, i) => { c.position.x += dt * (0.12 + i * 0.05); c.position.z -= dt * (0.12 + i * 0.05); if (c.position.x > 34) { c.position.x -= 58; c.position.z += 58 } })
    if (follow) look.lerp(focus(), Math.min(1, dt * 5))
    frame()
    run()
  }
  let near: AreaId | null = null
  const run = () => { if (!raf && visible && !still && !gone) raf = requestAnimationFrame(tick) }

  const setNight = (n: boolean) => {
    lights.sky.intensity = n ? 0.75 : 1.55
    lights.sky.color.set(n ? '#7d9be0' : '#dff1ff')
    lights.sun.color.set(n ? '#a9c0ff' : '#ffe9c4')
    lights.sun.intensity = n ? 0.95 : 2.5
    lamps.forEach((l) => (l.intensity = n ? 42 : 0))
    clouds.forEach((g) => g.traverse((m) => { if (m instanceof THREE.Mesh) (m.material as THREE.MeshBasicMaterial).opacity = n ? 0.14 : 0.8 }))
    if (still) frame()
  }

  // Click the ground to walk there
  const ray = new THREE.Raycaster()
  const onClick = (e: MouseEvent) => {
    const r = canvas.getBoundingClientRect()
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), cam)
    const hit = ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), v3)
    if (!hit) return
    const x = Math.round(hit.x), z = Math.round(hit.z)
    const s = spots.find((q) => Math.abs(x - q.x) < 4 && Math.abs(z - q.z) < 4)
    if (s) goTo(s.id)
    else if (free(x, z)) { goal = null; trail = route([Math.round(pos.x), Math.round(pos.z)], [x, z]); if (still && trail.length) { pos.set(x, 0, z); trail = []; frame() } }
  }
  canvas.addEventListener('click', onClick)

  const size = new ResizeObserver(() => { lay(); measure(); frame() })
  size.observe(o.host)
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); if (visible) run() })
  seen.observe(o.host)
  lay()
  measure()
  void document.fonts?.ready.then(() => { if (!gone) { shift.clear(); measure(); if (still) frame() } })
  setNight(!!o.night)
  if (still) { rise(99); o.onReady?.(); frame() } else { rise(0); run() }

  return {
    goTo,
    key(code, down) { if (down) { keys.add(code); trail = []; goal = null } else keys.delete(code) },
    setNight,
    snapshot(w, h) { o.host.style.width = w + 'px'; o.host.style.height = h + 'px'; lay(); frame(); return canvas.toDataURL('image/png') },
    dispose() {
      gone = true; cancelAnimationFrame(raf); size.disconnect(); seen.disconnect(); canvas.removeEventListener('click', onClick)
      scene.traverse((m) => { if (m instanceof THREE.Mesh) m.geometry.dispose() })
      renderer.dispose(); canvas.remove()
    },
  }
}
