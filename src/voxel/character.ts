import * as THREE from 'three'
import { Build } from './kit'

/** Describes one blocky person. Every field is about clothes, hair or accessories. */
export type Look = {
  skin: string
  hair: string
  hairStyle: 'short' | 'fringe' | 'swept' | 'thin' | 'long'
  top: string
  pattern?: { kind: 'plaid' | 'stripes'; color: string }
  jacketOver?: string
  trousers: string
  shoes?: string
  glasses?: string
  beard?: string
  lanyard?: string
  headphones?: string
}

export type Figure = {
  root: THREE.Group
  head: THREE.Group
  armL: THREE.Group
  armR: THREE.Group
  legL: THREE.Group
  legR: THREE.Group
}

/** Builds a person about 4.3 units tall, feet at y = 0, looking towards +z. */
export function makeFigure(l: Look): Figure {
  const limb = (b: Build, x: number, y: number, z = 0) => {
    const g = b.toGroup(); g.position.set(x, y, z); return g
  }
  const sleeve = l.top

  // Head, 1.4 wide. The pivot is the neck.
  const h = new Build().box(-0.7, 0, -0.65, 1.4, 1.35, 1.3, l.skin)
  h.box(-0.1, 0.44, 0.65, 0.2, 0.14, 0.07, shade(l.skin, 0.94))
  for (const x of [-0.44, 0.2]) h.box(x, 0.6, 0.645, 0.24, 0.2, 0.02, '#fbfaf5').box(x + 0.07, 0.6, 0.65, 0.12, 0.2, 0.025, '#2a1c14')
  for (const x of [-0.48, 0.18]) h.box(x, 0.88, 0.645, 0.3, 0.07, 0.04, l.hair)
  // Smile: teeth, a dark lower lip and raised corners
  const lip = shade(l.skin, 0.28)
  h.box(-0.24, 0.23, 0.645, 0.48, 0.09, 0.05, '#fffdf6').box(-0.24, 0.15, 0.645, 0.48, 0.08, 0.06, lip).box(-0.34, 0.23, 0.645, 0.1, 0.12, 0.06, lip).box(0.24, 0.23, 0.645, 0.1, 0.12, 0.06, lip)
  if (l.beard) h.box(-0.73, -0.04, 0.1, 1.46, 0.2, 0.62, l.beard).box(-0.73, 0.1, 0.1, 0.12, 0.55, 0.6, l.beard).box(0.61, 0.1, 0.1, 0.12, 0.55, 0.6, l.beard).box(-0.3, 0.36, 0.645, 0.6, 0.07, 0.07, l.beard)
  if (l.glasses) {
    for (const x of [-0.55, 0.1]) {
      h.box(x, 0.86, 0.7, 0.45, 0.06, 0.05, l.glasses).box(x, 0.5, 0.7, 0.45, 0.06, 0.05, l.glasses)
        .box(x, 0.5, 0.7, 0.06, 0.42, 0.05, l.glasses).box(x + 0.39, 0.5, 0.7, 0.06, 0.42, 0.05, l.glasses)
    }
    h.box(-0.1, 0.72, 0.7, 0.2, 0.06, 0.05, l.glasses).box(-0.74, 0.74, 0, 0.05, 0.08, 0.72, l.glasses).box(0.69, 0.74, 0, 0.05, 0.08, 0.72, l.glasses)
  }
  hair(h, l)
  if (l.headphones) h.box(-0.92, 0.35, -0.25, 0.22, 0.6, 0.55, l.headphones).box(0.7, 0.35, -0.25, 0.22, 0.6, 0.55, l.headphones).box(-0.86, 0.9, -0.08, 0.12, 0.8, 0.2, '#2b2f36').box(0.74, 0.9, -0.08, 0.12, 0.8, 0.2, '#2b2f36').box(-0.86, 1.66, -0.08, 1.72, 0.12, 0.2, '#2b2f36')

  // Torso
  const t = new Build().box(-0.7, 1.3, -0.36, 1.4, 1.55, 0.72, l.top)
  weave(t, l, -0.7, 1.3, -0.36, 1.4, 1.55, 0.72)
  t.box(-0.16, 2.7, 0.3, 0.32, 0.16, 0.08, l.jacketOver ?? shade(l.top, 0.75))
  if (l.jacketOver) t.box(-0.16, 1.85, 0.34, 0.32, 1, 0.05, l.jacketOver).box(-0.24, 1.85, 0.35, 0.09, 1, 0.05, shade(l.top, 0.7)).box(0.15, 1.85, 0.35, 0.09, 1, 0.05, shade(l.top, 0.7))
  if (l.lanyard) t.box(-0.24, 2.15, 0.375, 0.07, 0.7, 0.03, l.lanyard).box(0.17, 2.15, 0.375, 0.07, 0.7, 0.03, l.lanyard).box(-0.24, 2.1, 0.375, 0.48, 0.07, 0.03, l.lanyard).box(-0.22, 1.55, 0.375, 0.44, 0.55, 0.04, '#f4f6fb').box(-0.22, 1.9, 0.38, 0.44, 0.2, 0.045, '#3d5fc4')

  // Arms and legs swing from the shoulder and the hip.
  const arm = () => {
    const a = new Build().box(-0.23, -1.0, -0.27, 0.46, 1.1, 0.54, sleeve).box(-0.2, -1.4, -0.24, 0.4, 0.42, 0.48, l.skin)
    weave(a, l, -0.23, -1.0, -0.27, 0.46, 1.1, 0.54)
    return a
  }
  const leg = () => new Build().box(-0.33, -1.1, -0.33, 0.66, 1.15, 0.66, l.trousers).box(-0.35, -1.35, -0.35, 0.7, 0.27, 0.86, l.shoes ?? '#2b2624')

  const root = new THREE.Group()
  const f: Figure = {
    root,
    head: limb(h, 0, 2.87),
    armL: limb(arm(), -0.95, 2.72),
    armR: limb(arm(), 0.95, 2.72),
    legL: limb(leg(), -0.35, 1.35),
    legR: limb(leg(), 0.35, 1.35),
  }
  root.add(t.toGroup(), f.head, f.armL, f.armR, f.legL, f.legR)
  return f
}

function weave(b: Build, l: Look, x: number, y: number, z: number, w: number, h: number, d: number) {
  if (!l.pattern) return
  const e = 0.012, c = l.pattern.color, step = l.pattern.kind === 'plaid' ? 0.33 : 0.28, t = l.pattern.kind === 'plaid' ? 0.1 : 0.05
  for (let i = x + step / 2; i < x + w - 0.04; i += step) b.box(i, y, z - e, t, h, d + e * 2, c)
  for (let k = z + step / 2; k < z + d - 0.04; k += step) b.box(x - e, y, k, w + e * 2, h, t, c)
  if (l.pattern.kind === 'plaid') for (let j = y + 0.12; j < y + h - 0.05; j += step) b.box(x - e, j, z - e, w + e * 2, 0.09, d + e * 2, c)
}

function hair(h: Build, l: Look) {
  const c = l.hair, lift = shade(l.hair, 1.35)
  if (l.hairStyle === 'thin') { h.box(-0.74, 0.6, -0.7, 1.48, 0.55, 0.75, c).box(-0.72, 1.15, -0.68, 1.44, 0.3, 1.1, c); return }
  h.box(-0.76, 0.55, -0.72, 1.52, 0.9, 0.85, c).box(-0.76, 1.2, -0.72, 1.52, 0.34, 1.42, c)
  if (l.hairStyle === 'fringe') h.box(-0.76, 0.98, 0.55, 0.62, 0.4, 0.22, c).box(-0.2, 1.06, 0.55, 0.5, 0.3, 0.22, lift).box(0.3, 0.94, 0.55, 0.46, 0.4, 0.22, c).box(-0.6, 1.5, -0.5, 1.2, 0.18, 1.0, c)
  if (l.hairStyle === 'swept') h.box(-0.7, 1.5, -0.55, 1.2, 0.28, 1.1, c).box(-0.3, 1.62, 0.1, 0.95, 0.24, 0.6, lift).box(0.2, 1.32, 0.45, 0.5, 0.32, 0.32, c)
  if (l.hairStyle === 'short') h.box(-0.6, 1.5, -0.5, 1.2, 0.14, 1.05, c).box(-0.76, 1.12, 0.52, 1.52, 0.2, 0.2, c)
  if (l.hairStyle === 'long') h.box(-0.8, -0.5, -0.74, 1.6, 1.2, 0.6, c).box(-0.76, 1.05, 0.52, 1.52, 0.28, 0.2, c)
}

export function shade(hex: string, k: number) {
  const c = new THREE.Color(hex)
  c.r = Math.min(1, c.r * k); c.g = Math.min(1, c.g * k); c.b = Math.min(1, c.b * k)
  return '#' + c.getHexString()
}

/** The explorer who walks around the map. */
export const EXPLORER: Look = {
  skin: '#d59a6c', hair: '#1f1815', hairStyle: 'swept', top: '#e8792f', trousers: '#33435f', shoes: '#f2efe6', headphones: '#3fb6a8',
}

/** The four winners on stage, left to right in the Hackfiniti photo. Colours come from what they are wearing. */
export const TEAM: Look[] = [
  { skin: '#c08558', hair: '#1a1412', hairStyle: 'short', top: '#ece6d6', pattern: { kind: 'plaid', color: '#4a4644' }, trousers: '#4d5f78', lanyard: '#26345e' },
  { skin: '#ecc09a', hair: '#15110f', hairStyle: 'fringe', top: '#1b1d27', trousers: '#26282e', lanyard: '#2c3f7c' },
  { skin: '#b67c52', hair: '#1a1412', hairStyle: 'swept', top: '#6d7075', trousers: '#25262b', glasses: '#17181b', lanyard: '#26345e' },
  { skin: '#cb9065', hair: '#14100e', hairStyle: 'swept', top: '#232c45', pattern: { kind: 'stripes', color: '#d8dce6' }, trousers: '#ece9e1', glasses: '#17181b', beard: '#1a1412', lanyard: '#26345e' },
]
export const PRESENTER: Look = { skin: '#b98057', hair: '#1b1614', hairStyle: 'thin', top: '#20294a', pattern: { kind: 'plaid', color: '#2f3b66' }, jacketOver: '#e4e7f0', trousers: '#3c434e', glasses: '#2a2420' }
