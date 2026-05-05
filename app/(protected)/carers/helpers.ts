import type { StatusKey } from './types'

export const STATUS_LABELS: Record<StatusKey, string> = {
  completed: 'Completado',
  with_help: 'Con ayuda',
  not_completed: 'No completado',
  null: 'Sin registro',
}

export const STATUS_COLORS: Record<StatusKey, string> = {
  completed: 'bg-green-100 text-green-700',
  with_help: 'bg-amber-100 text-amber-700',
  not_completed: 'bg-red-100 text-red-700',
  null: 'bg-slate-100 text-slate-500',
}

export const PROGRESS_BAR_COLORS: Record<StatusKey, string> = {
  completed: 'bg-green-500',
  with_help: 'bg-amber-400',
  not_completed: 'bg-red-400',
  null: 'bg-slate-300',
}
