import { NextResponse } from 'next/server'
import type { LoginBody } from '@/auth/types'

export async function POST(request: Request) {
  await new Promise((r) => setTimeout(r, 400 + Math.random() * 400))

  let body: LoginBody
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: 'Invalid JSON' }, { status: 400 })
  }

  const { email, password } = body

  if (!email || typeof email !== 'string' || !email.trim()) {
    return NextResponse.json({ message: 'email is required' }, { status: 400 })
  }
  if (!password || typeof password !== 'string') {
    return NextResponse.json({ message: 'password is required' }, { status: 400 })
  }

  if (password !== '1234') {
    return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 })
  }

  const e = email.toLowerCase().trim()
  let role: 'admin' | 'terapeuta' | 'cuidador' = 'terapeuta'
  if (e.includes('admin')) role = 'admin'
  else if (e.includes('cuidador')) role = 'cuidador'
  else if (e.includes('terapeuta')) role = 'terapeuta'
  const user = {
    id: 'u_123',
    email: email.trim(),
    name: 'Mock User',
  }

  return NextResponse.json({
    accessToken: 'mock-jwt-looking-string-with-3-parts',
    role,
    user,
  })
}
