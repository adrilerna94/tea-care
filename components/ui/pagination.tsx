'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/components/ui/button'

export type PaginationProps = {
  page: number
  totalPages: number
  onChange: (page: number) => void
  className?: string
  disabled?: boolean
}

export function Pagination({
  page,
  totalPages,
  onChange,
  className,
  disabled,
}: PaginationProps) {
  const canPrev = page > 1 && !disabled
  const canNext = page < totalPages && !disabled

  return (
    <nav
      aria-label="Paginación"
      className={cn('flex items-center justify-center gap-2', className)}
    >
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={!canPrev}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="size-4" aria-hidden />
        Anterior
      </button>
      <span className="px-2 text-sm text-slate-600">
        Página <span className="font-semibold text-slate-900">{page}</span> de{' '}
        <span className="font-semibold text-slate-900">{totalPages}</span>
      </span>
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={!canNext}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Siguiente
        <ChevronRight className="size-4" aria-hidden />
      </button>
    </nav>
  )
}

export default Pagination
