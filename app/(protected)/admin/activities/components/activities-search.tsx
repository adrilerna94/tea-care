'use client'

type ActivitiesSearchProps = {
  value: string
  onChange: (value: string) => void
}

export default function ActivitiesSearch({ value, onChange }: ActivitiesSearchProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar actividades..."
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-500"
      />
    </div>
  )
}
