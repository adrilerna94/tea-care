'use client'

import { Lightbulb } from 'lucide-react'

export default function RestTipsCard() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-purple-300 bg-purple-50 p-5 shadow-sm">
      {/* HEADER */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold text-gray-900">
            Sugerencias para tu descanso
          </h3>
        </div>

        <div className="rounded-full bg-purple-100 p-2 text-purple-600">
          <Lightbulb size={16} />
        </div>
      </div>

      {/* LISTA */}
      <ul className="text-sm text-gray-700 space-y-1">
        <li>• Apoya bien la espalda y deja los hombros sueltos</li>
        <li>• Silencia notificaciones del móvil</li>
        <li>• Si puedes, sal al exterior y mira algo lejano</li>
        <li>• Cierra los ojos unos minutos y respira pausadamente</li>
      </ul>
    </div>
  )
}
