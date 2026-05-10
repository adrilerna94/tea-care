'use client'

import { UserRound, Stethoscope, ShieldCheck } from 'lucide-react'

interface AssignedByBadgeProps {
  role: 'therapist' | 'carer' | 'admin' | null
  name: string | null
  size?: 'sm' | 'xs'
}

export function AssignedByBadge({ role, name, size = 'sm' }: AssignedByBadgeProps) {
  if (!role) return null

  const config = {
    therapist: {
      icon: Stethoscope,
      label: name ?? 'Terapeuta',
      containerStyle: { background: '#E6F1FB', color: '#0C447C' },
    },
    carer: {
      icon: UserRound,
      label: 'Asignado por ti',
      containerStyle: { background: '#EAF3DE', color: '#27500A' },
    },
    admin: {
      icon: ShieldCheck,
      label: name ?? 'Administrador',
      containerStyle: { background: '#EEEDFE', color: '#3C3489' },
    },
  } as const

  const { icon: Icon, label, containerStyle } = config[role]
  const textSize = size === 'xs' ? '9px' : '10px'
  const iconSize = size === 'xs' ? 'h-2.5 w-2.5' : 'h-3 w-3'

  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold"
      style={{ ...containerStyle, fontSize: textSize }}
    >
      <Icon className={iconSize} strokeWidth={2} aria-hidden />
      {label}
    </span>
  )
}
