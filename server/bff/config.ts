import 'server-only'

// Allow self-signed certs in development (API on https://localhost)
if (process.env.NODE_ENV === 'development') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
}

export function getApiBase(): string {
  const base = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? ''
  return base.replace(/\/$/, '')
}
