import 'server-only'

import { cookies } from 'next/headers'

/**
 * Lee todas las cabeceras Set-Cookie (logout puede enviar varias para borrar tokens).
 * `Headers.get('set-cookie')` solo devuelve una; `getSetCookie()` devuelve todas (Node/undici).
 */
function getAllRawSetCookieHeaders(response: Response): string[] {
  const getSetCookie = response.headers.getSetCookie?.bind(response.headers)
  if (typeof getSetCookie === 'function') {
    return getSetCookie().filter(Boolean)
  }
  const single = response.headers.get('set-cookie')
  if (!single) return []
  return single.split(/,(?=\s*[^;,\s]+=)/).map((s) => s.trim())
}

/**
 * Replays `Set-Cookie` from the .NET API onto the Next.js response so auth cookies
 * are stored on the frontend origin (BFF), not on the API host.
 * Si el API envía borrado (Max-Age=0, valor vacío + Expires, etc.), usa `cookies().delete`.
 */
export async function forwardSetCookiesFromResponse(response: Response): Promise<void> {
  const cookieStore = await cookies()
  const rawLines = getAllRawSetCookieHeaders(response)

  for (const trimmed of rawLines) {
    if (!trimmed) continue

    const segments = trimmed.split(';').map((s) => s.trim())
    const nameValue = segments[0]
    if (!nameValue) continue

    const eqIdx = nameValue.indexOf('=')
    if (eqIdx === -1) continue
    const name = nameValue.slice(0, eqIdx)
    const value = nameValue.slice(eqIdx + 1)

    const opts: Parameters<typeof cookieStore.set>[2] = {}
    let maxAgeZero = false
    let hasExpires = false

    for (const attr of segments.slice(1)) {
      const lower = attr.toLowerCase()
      if (lower === 'httponly') opts.httpOnly = true
      else if (lower === 'secure') opts.secure = true
      else if (lower === 'samesite=lax') opts.sameSite = 'lax'
      else if (lower === 'samesite=strict') opts.sameSite = 'strict'
      else if (lower === 'samesite=none') opts.sameSite = 'none'
      else if (lower.startsWith('path=')) opts.path = attr.slice(5)
      else if (lower.startsWith('max-age=')) {
        const n = parseInt(attr.slice(8), 10)
        opts.maxAge = n
        if (n === 0) maxAgeZero = true
      } else if (lower.startsWith('expires=')) {
        hasExpires = true
      }
    }

    const looksLikeDelete =
      maxAgeZero || (value === '' && hasExpires) || (value === '' && segments.length > 1)

    if (looksLikeDelete) {
      cookieStore.delete(name)
    } else {
      cookieStore.set(name, value, opts)
    }
  }
}
