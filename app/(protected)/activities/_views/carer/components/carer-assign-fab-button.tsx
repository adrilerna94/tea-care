'use client'

import { useEffect, useRef, useState } from 'react'
import { UserPlus } from 'lucide-react'

interface CarerAssignFabButtonProps {
  onOpenDrawer: () => void
}

export function CarerAssignFabButton({ onOpenDrawer }: CarerAssignFabButtonProps) {
  const [expanded, setExpanded] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  function handleClick() {
    if (!expanded) {
      setExpanded(true)
      timerRef.current = setTimeout(() => setExpanded(false), 3000)
    } else {
      if (timerRef.current) clearTimeout(timerRef.current)
      setExpanded(false)
      onOpenDrawer()
    }
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Asignar actividades"
      className="md:hidden fixed bottom-6 right-5 z-[45] shadow-lg flex items-center gap-2 overflow-hidden transition-all duration-300 ease-in-out"
      style={{
        background: '#1e293b',
        color: '#fff',
        height: '48px',
        width: expanded ? '196px' : '48px',
        borderRadius: expanded ? '24px' : '50%',
        paddingLeft: expanded ? '16px' : '0',
        paddingRight: expanded ? '16px' : '0',
        justifyContent: expanded ? 'flex-start' : 'center',
      }}
    >
      <UserPlus className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden />
      <span
        className="text-sm font-semibold whitespace-nowrap overflow-hidden transition-all duration-300"
        style={{
          maxWidth: expanded ? '140px' : '0px',
          opacity: expanded ? 1 : 0,
        }}
      >
        Asignar actividades
      </span>
    </button>
  )
}
