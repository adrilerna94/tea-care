'use client'

import { useLayoutEffect, useState } from 'react'

/**
 * Suscripción a `window.matchMedia`. Primer render `false` para alinear SSR/hidratación;
 * el valor real se aplica en `useLayoutEffect`.
 *
 * @example
 * const isMdUp = useMediaQuery('(min-width: 768px)')
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useLayoutEffect(() => {
    const mq = window.matchMedia(query)
    setMatches(mq.matches)
    const listener = () => setMatches(mq.matches)
    mq.addEventListener('change', listener)
    return () => mq.removeEventListener('change', listener)
  }, [query])

  return matches
}
