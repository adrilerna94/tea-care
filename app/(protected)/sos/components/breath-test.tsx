'use client'

import { useBreathing } from '../hooks/useBreathing'

export default function BreathTest() {
  const { phase, secondsLeft, start, stop } = useBreathing()

  const getScale = () => {
    if (phase === 'inhale') return 'scale-125'
    if (phase === 'hold') return 'scale-125'
    if (phase === 'exhale') return 'scale-90'
    return 'scale-100'
  }

  const getLabel = () => {
    if (phase === 'inhale') return 'Inhala'
    if (phase === 'hold') return 'Sostén'
    if (phase === 'exhale') return 'Exhala'
    return 'Listo'
  }

  const getDuration = () => {
    if (phase === 'inhale') return 4000
    if (phase === 'hold') return 7000
    if (phase === 'exhale') return 8000
    return 500
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* HEADER (igual que relajación aunque sea simple) */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-gray-400">RESPIRACIÓN GUIADA</span>

        <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-600">
          • {phase === 'idle' ? 'Listo' : 'En curso'}
        </span>
      </div>

      {/* 🔲 BLOQUE GRIS GRANDE (CLAVE) */}
      <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 py-10 text-center">
        {/* 🔵 CÍRCULO */}
        <div
          style={{
            transition: `transform ${getDuration()}ms ease-in-out`,
          }}
          className={`flex h-44 w-44 items-center justify-center rounded-full bg-blue-500 text-white text-xl font-semibold ${getScale()}`}
        >
          <div>
            <div>{getLabel()}</div>
            {secondsLeft > 0 && <div className="text-sm opacity-80">{secondsLeft}s</div>}
          </div>
        </div>

        {/* CONSEJO */}
        <p className="text-sm text-gray-500 mt-8 max-w-md">
          Siéntate con la espalda apoyada. Respira por la nariz inhalando y exhala
          lentamente por la boca.
        </p>
      </div>

      {/* FOOTER (BOTONES separados) */}
      <div className="flex items-center justify-end gap-3 mt-6">
        <button
          onClick={start}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm text-white hover:bg-blue-700"
        >
          ▶ Iniciar
        </button>

        <button
          onClick={stop}
          className="rounded-lg border border-gray-200 px-5 py-2 text-sm text-gray-600 hover:bg-gray-50"
        >
          Detener
        </button>
      </div>
    </div>
  )
}
