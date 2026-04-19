'use client'

import UsersCard from './users-card'
import type { User } from '../types'

interface UsersCardListProps {
  users: User[]
  onEditUser?: (id: string) => void
  onDeleteUser?: (user: User) => void
}

export default function UsersCardList({
  users,
  onEditUser,
  onDeleteUser,
}: UsersCardListProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {users.map((user) => (
        <UsersCard
          key={user.id}
          user={user}
          onEditUser={onEditUser}
          onDeleteUser={onDeleteUser}
        />
      ))}
    </div>
  )
}
