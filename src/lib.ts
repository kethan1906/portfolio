import { useCallback, useEffect, useSyncExternalStore } from 'react'
import { audioContext, startMusic, stopMusic } from './music'

/** Resolves a file from the public folder, whatever address the site is served from. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

const read = (key: string) => { try { return localStorage.getItem(key) } catch { return null } }
const write = (key: string, value: string) => { try { localStorage.setItem(key, value) } catch { /* private mode */ } }

const listeners = new Set<() => void>()
const settings = {
  night: read('theme') ? read('theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches,
  sound: read('sound') !== 'off',
}
const notify = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } }

export function useNight() {
  const night = useSyncExternalStore(subscribe, () => settings.night)
  useEffect(() => { document.documentElement.dataset.theme = night ? 'dark' : 'light' }, [night])
  return [night, () => { settings.night = !settings.night; write('theme', settings.night ? 'dark' : 'light'); notify() }] as const
}

/** Short square-wave blips for buttons. */
export function blip(kind: 'tap' | 'open' | 'arrive' = 'tap') {
  if (!settings.sound || !navigator.userActivation?.hasBeenActive) return
  const audio = audioContext()
  const notes = { tap: [330], open: [330, 494], arrive: [392, 494, 659] }[kind]
  notes.forEach((f, i) => {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.075
    o.type = 'square'; o.frequency.value = f
    g.gain.setValueAtTime(0.025, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09)
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.1)
  })
}

/** Music starts at the first click, tap or key press, because browsers block it before that. */
export function useSound() {
  const on = useSyncExternalStore(subscribe, () => settings.sound)
  useEffect(() => {
    if (!on) { stopMusic(); return }
    const go = () => { if (settings.sound && navigator.userActivation?.hasBeenActive !== false) { startMusic(); off() } }
    const events = ['click', 'keydown', 'pointerup'] as const
    const off = () => events.forEach((e) => removeEventListener(e, go))
    events.forEach((e) => addEventListener(e, go))
    if (navigator.userActivation?.hasBeenActive) go()
    const away = () => { if (document.hidden) stopMusic(); else if (navigator.userActivation?.hasBeenActive) startMusic() }
    document.addEventListener('visibilitychange', away)
    return () => { off(); document.removeEventListener('visibilitychange', away) }
  }, [on])
  return [on, () => { settings.sound = !settings.sound; write('sound', settings.sound ? 'on' : 'off'); notify() }] as const
}

const onHash = (l: () => void) => { addEventListener('hashchange', l); return () => removeEventListener('hashchange', l) }
/** The open project lives in the address, so a project can be linked and the back button closes it. */
export function useProjectHash() {
  const hash = useSyncExternalStore(onHash, () => location.hash)
  const slug = hash.startsWith('#project-') ? hash.slice(9) : null
  const close = useCallback(() => {
    history.replaceState(null, '', '#projects')
    dispatchEvent(new HashChangeEvent('hashchange'))
  }, [])
  return [slug, close] as const
}
