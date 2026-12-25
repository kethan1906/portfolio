/**
 * Background music: a slow, original piano tune over soft chords, played with the Web Audio API.
 * There are no audio files. One loop is 16 bars of eight steps.
 */
const STEP = 0.52 // seconds per eighth note
const F = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

// One chord per bar, as MIDI notes
const CHORDS = [
  [41, 57, 60, 67], [39, 55, 58, 65], [46, 53, 62, 65], [48, 55, 58, 65],
  [41, 57, 60, 64], [43, 58, 62, 65], [39, 58, 62, 67], [48, 58, 62, 67],
]
// Melody, one string per bar. A dot is a rest, letters are notes of the scale below.
const SCALE: Record<string, number> = { a: 65, b: 67, c: 69, d: 70, e: 72, f: 74, g: 75, h: 77, i: 79, j: 81 }
const TUNE = [
  'e...c.b.', '....g.f.', 'd.....f.', 'b.......',
  'h.e...c.', 'd...b...', '..g.i...', 'f.......',
  '..c.e.i.', 'h.....g.', 'f.d...a.', '....b.d.',
  'e.....j.', 'i...f...', 'g.d...b.', '........',
]
export const LOOP_STEPS = TUNE.length * 8

function bus(ctx: BaseAudioContext) {
  const master = ctx.createGain(), low = ctx.createBiquadFilter(), delay = ctx.createDelay(2), back = ctx.createGain(), wet = ctx.createGain()
  low.type = 'lowpass'; low.frequency.value = 1900
  delay.delayTime.value = STEP * 1.5; back.gain.value = 0.5; wet.gain.value = 0.5
  low.connect(master); low.connect(delay); delay.connect(back).connect(delay); delay.connect(wet).connect(master)
  master.connect(ctx.destination)
  return { master, input: low }
}

function note(ctx: BaseAudioContext, out: AudioNode, midi: number, at: number, length: number, volume: number, type: OscillatorType, attack: number) {
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.value = F(midi)
  g.gain.setValueAtTime(0.0001, at)
  g.gain.linearRampToValueAtTime(volume, at + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, at + length)
  o.connect(g).connect(out); o.start(at); o.stop(at + length + 0.05)
}

/** A soft piano: a few harmonics, where the higher ones fade sooner. */
function piano(ctx: BaseAudioContext, out: AudioNode, midi: number, at: number, volume: number) {
  ;[[0, 1, 4.2], [12, 0.32, 2.4], [19, 0.12, 1.3], [24, 0.06, 0.8]].forEach(([up, part, length]) => note(ctx, out, midi + up, at, length, volume * part, 'sine', 0.014))
}

/** Schedules one step of the loop. */
export function playStep(ctx: BaseAudioContext, out: AudioNode, step: number, at: number) {
  const bar = Math.floor(step / 8) % TUNE.length, beat = step % 8
  const chord = CHORDS[bar % CHORDS.length]
  if (beat === 0) {
    piano(ctx, out, chord[0], at, 0.15)
    chord.slice(1).forEach((m) => note(ctx, out, m, at, STEP * 10, 0.03, 'triangle', 1.4))
  }
  if (beat === 4) piano(ctx, out, chord[1 + (bar % 3)], at, 0.06)
  const m = SCALE[TUNE[bar][beat]]
  if (m) piano(ctx, out, m, at, 0.15)
}

let ctx: AudioContext | null = null
let line: ReturnType<typeof bus> | null = null
let timer = 0
let step = 0
let next = 0

export const audioContext = () => (ctx ??= new AudioContext())

/** Starts or carries on. Browsers only allow this after the visitor has clicked, tapped or pressed a key. */
export function startMusic() {
  const c = audioContext()
  void c.resume()
  line ??= bus(c)
  line.master.gain.cancelScheduledValues(c.currentTime)
  line.master.gain.setTargetAtTime(1, c.currentTime, 0.8)
  if (timer) return
  next = c.currentTime + 0.15
  const fill = () => {
    if (next < c.currentTime) next = c.currentTime + 0.1
    while (next < c.currentTime + 1.6) { playStep(c, line!.input, step, next); step = (step + 1) % LOOP_STEPS; next += STEP }
  }
  fill()
  timer = window.setInterval(fill, 400)
}

export function stopMusic() {
  clearInterval(timer); timer = 0
  if (ctx && line) line.master.gain.setTargetAtTime(0, ctx.currentTime, 0.15)
}

/** Renders the tune without speakers. Used for checking levels. */
export async function renderMusic(seconds: number) {
  const c = new OfflineAudioContext(1, 22050 * seconds, 22050), l = bus(c)
  l.master.gain.value = 1
  for (let s = 0; s * STEP < seconds; s++) playStep(c, l.input, s % LOOP_STEPS, s * STEP)
  return (await c.startRendering()).getChannelData(0)
}
