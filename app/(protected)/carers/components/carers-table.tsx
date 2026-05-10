import type { TherapistCarerView } from '@/types/api'
import type { CarerChild } from '../types'
import { CarerRow } from './carer-row'

interface CarersTableProps {
  carers: TherapistCarerView[]
  childrenMap: Record<string, CarerChild[]>
  onSelect: (carer: TherapistCarerView) => void
  onRemove: (carer: TherapistCarerView) => void
}

const COLUMNS = [
  'Cuidador',
  'Ciudad',
  'Niños',
  'Actividades',
  'Progreso',
  'Estado',
  'Asignado',
  'Acciones',
]

export function CarersTable({
  carers,
  childrenMap,
  onSelect,
  onRemove,
}: CarersTableProps) {
  return (
    <div className="rounded-xl border border-[--border] overflow-hidden bg-[--bg-white]">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 border-b border-[--border]">
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col}
                className="px-4 py-3 text-left text-xs uppercase tracking-wide text-[--text-muted] font-medium"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {carers.map((carer) => (
            <CarerRow
              key={carer.carerId}
              carer={carer}
              children={childrenMap[carer.carerId] ?? []}
              onSelect={onSelect}
              onRemove={onRemove}
            />
          ))}
        </tbody>
      </table>
      {carers.length === 0 && (
        <div className="flex flex-col items-center gap-2 py-12 text-[--text-muted]">
          <span className="text-sm font-medium">Sin resultados</span>
          <span className="text-xs">Prueba con otros filtros</span>
        </div>
      )}
    </div>
  )
}
