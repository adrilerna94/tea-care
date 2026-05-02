'use client'

import { useLayoutEffect, useState } from 'react'

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    // En SSR esto no se ejecuta porque el módulo es 'use client'
    // pero por si acaso (test environments, etc.)
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useLayoutEffect(() => {
    const mq = window.matchMedia(query)

    // Sincroniza si el query cambió entre el lazy init y el effect
    setMatches(mq.matches)

    const listener = (e: MediaQueryListEvent) => setMatches(e.matches)
    mq.addEventListener('change', listener)
    return () => mq.removeEventListener('change', listener)
  }, [query])

  return matches
}

/**
 * ┌─────────────────────────────────────────────────────────────┐
 * │              useEffect  vs  useLayoutEffect                 │
 * └─────────────────────────────────────────────────────────────┘
 *
 * ⚙️  useEffect                         🔒 useLayoutEffect
 * ─────────────────────────────         ──────────────────────────
 * 1. React renderiza el JSX             1. React renderiza el JSX
 * 2. El navegador PINTA el DOM          2. useLayoutEffect se ejecuta
 * 3. useEffect se ejecuta               3. El navegador PINTA el DOM
 * 4. setState → re-render               4. setState → re-render
 *
 *       ⚠️  Flash visible                     ✅ Sin flash
 *
 * ─────────────────────────────────────────────────────────────────
 *
 * 👁️  Lo que ve el usuario:
 *
 *  useEffect          │  useLayoutEffect
 *  ────────────────── │  ──────────────────
 *  [❌ wrong render]  │  [✅ correct render]
 *  [✅ correct render]│
 *
 * ─────────────────────────────────────────────────────────────────
 *
 * 📋 useEffect      → asíncrono, post-paint. Para fetches, suscripciones
 *                     externas, timers. No bloquea el navegador.
 *
 * 📐 useLayoutEffect → síncrono, pre-paint. Para leer/mutar el DOM,
 *                      media queries, medidas de layout. Evita flashes.
 *
 * ─────────────────────────────────────────────────────────────────
 *
 * 🎯 En este hook usamos useLayoutEffect porque:
 *
 *    matchMedia lee el DOM → debe ocurrir antes del primer paint
 *    para que el componente correcto se muestre desde el frame 0.
 *
 *    Con useEffect, en el mount siempre habría un render con `false`
 *    visible antes de corregirse → parpadeo en pantalla.
 */
