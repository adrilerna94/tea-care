'use client'

export default function RelaxationCard() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-green-500 bg-green-50 p-5 shadow-md">
      {/* HEADER */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold text-gray-900">Relajación muscular</h3>
          <p className="text-xs text-gray-500">Progresiva de Jacobson</p>
        </div>

        <div className="rounded-full bg-green-100 p-2 text-green-600">🌿</div>
      </div>

      {/* DESCRIPCIÓN */}
      <p className="text-sm text-gray-700">
        Tensa y suelta grupos musculares para liberar tensión.
      </p>

      {/* BADGE */}
      <div className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
        6 pasos
      </div>
    </div>
  )
}
