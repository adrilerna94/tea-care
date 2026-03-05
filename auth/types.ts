export type Role = 'admin' | 'terapeuta' | 'cuidador'

export type User = {
  id: string
  email: string
  role: Role
}

export type Session = {
  user: User
}
