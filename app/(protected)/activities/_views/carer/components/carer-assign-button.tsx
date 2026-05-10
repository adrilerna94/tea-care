'use client'

import { UserPlus } from 'lucide-react'

interface CarerAssignButtonProps {
  onClick: () => void
}

export function CarerAssignButton({ onClick }: CarerAssignButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="hidden md:inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-opacity hover:opacity-85"
      style={{ background: '#12172B', color: '#fff' }}
    >
      <UserPlus className="h-4 w-4" strokeWidth={2} aria-hidden />
      Asignar actividades
    </button>
  )
}
