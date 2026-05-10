'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { FAVORITES_COOKIE_KEY, FAVORITES_COOKIE_MAX_AGE } from './_lib/constants'
import { readFavorites } from './_lib/favorites'

export async function toggleFavoriteAction(therapistId: string): Promise<void> {
  if (!therapistId || typeof therapistId !== 'string') return

  const current = await readFavorites()
  const next = current.includes(therapistId)
    ? current.filter((id) => id !== therapistId)
    : [...current, therapistId]

  const store = await cookies()
  store.set(FAVORITES_COOKIE_KEY, JSON.stringify(next), {
    httpOnly: true,
    secure: process.env.VERCEL_ENV === 'production',
    sameSite: 'none',
    path: '/',
    maxAge: FAVORITES_COOKIE_MAX_AGE,
  })

  revalidatePath('/therapists')
}
