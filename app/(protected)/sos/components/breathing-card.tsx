'use client'

export default function BreathingCard() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-blue-500 bg-blue-50 p-5 shadow-md">
      {/* HEADER */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold text-gray-900">Respiración 4-7-8</h3>
          <p className="text-xs text-gray-500">Técnica de relajación</p>
        </div>

        <div className="rounded-full bg-blue-100 p-2 text-blue-600">🫁</div>
      </div>

      {/* DESCRIPCIÓN */}
      <p className="text-sm text-gray-700">
        Inhala 4s · Sostén 7s · Exhala 8s. Muy relajante.
      </p>

      {/* BADGE */}
      <div className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
        Ciclo: 19s
      </div>
    </div>
  )
}
