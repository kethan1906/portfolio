import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

/** Resolves a file from the public folder, whatever address the site is served from. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

const slugNow = () => (location.hash.startsWith('#project-') ? location.hash.slice(9) : null)
const card = (slug: string | null) => (slug ? document.getElementById(`card-${slug}`) : null)

/**
 * The open project lives in the address, so it can be linked and the back button closes it.
 * Where the browser can, the project's colour block grows into its page and shrinks back.
 */
export function useProjectHash() {
  const [slug, setSlug] = useState(slugNow)
  useEffect(() => {
    let shown = slugNow()
    const change = () => {
      const from = shown
      const to = slugNow()
      if (from === to) return
      shown = to
      if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return setSlug(to)
      const start = from ? null : card(to)
      const end = to ? null : card(from)
      start?.classList.add('morph')
      const move = document.startViewTransition(() => {
        start?.classList.remove('morph')
        flushSync(() => setSlug(to))
        end?.classList.add('morph')
      })
      move.finished.finally(() => end?.classList.remove('morph'))
    }
    addEventListener('hashchange', change)
    return () => removeEventListener('hashchange', change)
  }, [])
  const close = useCallback(() => {
    if (!slugNow()) return
    history.replaceState(null, '', '#work')
    dispatchEvent(new HashChangeEvent('hashchange'))
  }, [])
  return [slug, close] as const
}
