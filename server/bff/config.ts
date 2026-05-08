import 'server-only'

// Allow self-signed certs in development (API on https://localhost)
// Node 22+ emits this warning per-connection; suppress it since it's intentional here.
if (process.env.NODE_ENV === 'development') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
  const _emitWarning = process.emitWarning.bind(process)
  process.emitWarning = (warning, ...args) => {
    const msg =
      typeof warning === 'string' ? warning : ((warning as Error)?.message ?? '')
    if (msg.includes('NODE_TLS_REJECT_UNAUTHORIZED')) return
    ;(_emitWarning as (...a: unknown[]) => void)(warning, ...args)
  }
}

export function getApiBase(): string {
  const base = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? ''
  return base.replace(/\/$/, '')
}
