const MAX_CATEGORY_NAME_LENGTH = 50

/** Devuelve un mensaje de error si el nombre supera el límite, null si es válido. */
export function checkCategoryLength(name: string): string | null {
  return name.trim().length > MAX_CATEGORY_NAME_LENGTH
    ? `El nombre no puede superar ${MAX_CATEGORY_NAME_LENGTH} caracteres`
    : null
}

/**
 * Normaliza la URL de imagen de una categoría dejando únicamente la ruta relativa.
 *
 * Supabase devuelve URLs completas del tipo:
 *   https://<project>.supabase.co/storage/v1/object/public/<bucket>/<file>
 * Esta función extrae la parte útil: /<bucket>/<file>
 *
 * Si el valor ya es una ruta relativa (empieza por "/") se devuelve sin cambios.
 */
export function toRelativeImagePath(url: string | null | undefined): string | null {
  if (!url) return null
  const trimmed = url.trim()
  if (!trimmed) return null

  if (trimmed.startsWith('/')) return trimmed

  const SUPABASE_MARKER = '/object/public'
  const idx = trimmed.indexOf(SUPABASE_MARKER)
  if (idx !== -1) {
    return trimmed.slice(idx + SUPABASE_MARKER.length) || null
  }

  try {
    return new URL(trimmed).pathname
  } catch {
    return trimmed
  }
}
