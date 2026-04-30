'use client'

import { Button, cn } from '@/components/ui/button'
import { Wind, Sparkles, Timer } from 'lucide-react'

type Props = {
  active: string
  onChange: (tab: string) => void
}

export default function SosTabs({ active, onChange }: Props) {
  const tabs = [
    { id: 'breath', label: 'Respiración', icon: Wind },
    { id: 'relax', label: 'Relajación', icon: Sparkles },
    { id: 'rest', label: 'Descanso', icon: Timer },
  ]

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {tabs.map((tab) => {
        const Icon = tab.icon

        return (
          <Button
            key={tab.id}
            variant="pill"
            onClick={() => onChange(tab.id)}
            className={cn(
              // base SIEMPRE gris
              'gap-2 bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900',

              // activo oscuro + texto blanco
              active === tab.id && 'bg-gray-900 !text-white hover:bg-gray-900',
            )}
          >
            <Icon size={16} />
            {tab.label}
          </Button>
        )
      })}
    </div>
  )
}
