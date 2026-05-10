import type { ChildDto } from '@/types/api'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? '/api/v1'

export type CreateChildPayload = {
  carerId: string
  firstName: string
  lastName: string
  birthDate: string | Date
  notes?: string | null
}

type ApiEnvelope<T> = {
  success: boolean
  data: T | null
  message: string
  errors: string[]
}

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: ApiEnvelope<unknown> | null,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

function readCsrfToken(): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

function toIsoDate(value: string | Date): string {
  return value instanceof Date ? value.toISOString() : value
}

export async function createChild(
  payload: CreateChildPayload,
  signal?: AbortSignal,
): Promise<ChildDto> {
  const csrf = readCsrfToken()

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  }
  if (csrf) headers['X-XSRF-TOKEN'] = csrf

  const body = {
    carerId: payload.carerId,
    firstName: payload.firstName.trim(),
    lastName: payload.lastName.trim(),
    birthDate: toIsoDate(payload.birthDate),
    notes: payload.notes ?? null,
  }

  const res = await fetch(`${API_BASE}/children`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify(body),
    signal,
  })

  let json: ApiEnvelope<ChildDto> | null = null
  try {
    json = (await res.json()) as ApiEnvelope<ChildDto>
  } catch {
    // empty body
  }

  if (!res.ok || !json?.success || !json.data) {
    const message =
      json?.message ??
      json?.errors?.[0] ??
      `Error ${res.status} al crear el niño.`
    throw new ApiError(res.status, json, message)
  }

  return json.data
}
