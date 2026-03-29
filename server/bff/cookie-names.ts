import 'server-only'

/**
 * Debe coincidir con `JwtSettings.AccessTokenCookieName` en el API .NET.
 * Sobrescribir con `BFF_ACCESS_TOKEN_COOKIE_NAME` si el backend usa otro nombre.
 */
export function getAccessTokenCookieName(): string {
  return process.env.BFF_ACCESS_TOKEN_COOKIE_NAME ?? 'access_token'
}

/** Misma constante que `TOKEN_XSRF_NAME` en AuthController (double-submit). */
export const XSRF_TOKEN_COOKIE = 'XSRF-TOKEN'

export const XSRF_REQUEST_HEADER = 'X-XSRF-TOKEN'
