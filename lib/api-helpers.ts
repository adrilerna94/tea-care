import { NextResponse } from 'next/server'
import type { ListResponse } from '@/types/api'

const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 20

function parsePositiveInt(value: string | null | undefined, fallback: number): number {
  if (value == null || value === '') return fallback
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) return fallback
  return Math.max(1, Math.floor(parsed))
}

export function paginate<T>(
  array: T[],
  page?: string | null,
  limit?: string | null,
): ListResponse<T> {
  const parsedPage = parsePositiveInt(page, DEFAULT_PAGE)
  const parsedLimit = parsePositiveInt(limit, DEFAULT_LIMIT)
  const start = (parsedPage - 1) * parsedLimit
  const end = start + parsedLimit
  return {
    data: array.slice(start, end),
    total: array.length,
    page: parsedPage,
    limit: parsedLimit,
  }
}

export function filterBySearch<T>(
  array: T[],
  term: string | null | undefined,
  fields: (keyof T)[],
): T[] {
  if (!term || !term.trim()) return array
  const lower = term.trim().toLowerCase()
  return array.filter((item) =>
    fields.some((field) => {
      const value = item[field]
      if (value == null) return false
      return String(value).toLowerCase().includes(lower)
    }),
  )
}

export function ok<T>(data: T, status = 200): NextResponse {
  return NextResponse.json({ data }, { status })
}

export function okList<T>(result: ListResponse<T>): NextResponse {
  return NextResponse.json(result)
}

export function err(message: string, status: number): NextResponse {
  return NextResponse.json({ error: message }, { status })
}
