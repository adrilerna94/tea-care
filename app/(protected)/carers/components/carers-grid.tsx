import type { TherapistCarerView } from '@/types/api'
import type { CarerChild } from '../types'
import { CarerCard } from './carer-card'

interface CarersGridProps {
  carers: TherapistCarerView[]
  childrenMap: Record<string, CarerChild[]>
  onSelect: (carer: TherapistCarerView) => void
  onRemove: (carer: TherapistCarerView) => void
}

export function CarersGrid({ carers, childrenMap, onSelect, onRemove }: CarersGridProps) {
  if (carers.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-12 text-[--text-muted]">
        <span className="text-sm font-medium">Sin resultados</span>
        <span className="text-xs">Prueba con otros filtros</span>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {carers.map((carer) => (
        <CarerCard
          key={carer.carerId}
          carer={carer}
          children={childrenMap[carer.carerId] ?? []}
          onSelect={onSelect}
          onRemove={onRemove}
        />
      ))}
    </div>
  )
}
