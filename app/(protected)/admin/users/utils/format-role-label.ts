export function formatRoleLabel(role: string): string {
  const t = role.trim()
  if (!t) return '—'
  return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()
}
