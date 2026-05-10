import { SearchX, Users } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'

type TherapistEmptyStateProps = {
  variant?: 'filtered' | 'empty'
}

export function TherapistEmptyState({ variant = 'filtered' }: TherapistEmptyStateProps) {
  if (variant === 'empty') {
    return (
      <EmptyState
        icon={<Users className="size-10 text-slate-400" aria-hidden />}
        title="No hay terapeutas disponibles"
        description="En este momento no hay terapeutas disponibles. Prueba con otros filtros o vuelve más tarde."
      />
    )
  }

  return (
    <EmptyState
      icon={<SearchX className="size-10 text-slate-400" aria-hidden />}
      title="No hemos encontrado terapeutas"
      description="Prueba a cambiar los filtros o la búsqueda para ampliar resultados."
    />
  )
}

export default TherapistEmptyState
