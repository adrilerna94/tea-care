'use client'

import { Clock, X } from 'lucide-react'

export type TherapistRecentSearchesProps = {
  recents: string[]
  onPick: (q: string) => void
  onClear: () => void
}

export function TherapistRecentSearches({
  recents,
  onPick,
  onClear,
}: TherapistRecentSearchesProps) {
  if (recents.length === 0) return null

  return (
    <div className="absolute left-0 right-0 top-full z-20 mt-1 flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-2 shadow-md">
      <div className="flex items-center justify-between px-2 py-1">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Recientes
        </span>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-700"
        >
          <X className="size-3" aria-hidden /> Limpiar
        </button>
      </div>
      <ul className="flex flex-col gap-0.5">
        {recents.map((r) => (
          <li key={r}>
            <button
              type="button"
              onClick={() => onPick(r)}
              className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
            >
              <Clock className="size-3.5 text-slate-400" aria-hidden />
              <span className="truncate">{r}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TherapistRecentSearches
