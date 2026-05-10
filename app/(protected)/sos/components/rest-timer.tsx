'use client'

import { useState } from 'react'
import { useRest } from '../hooks/useRest'
import { cn } from '@/components/ui/button'

export default function RestTimer() {
  const { timeLeft, duration, isRunning, start, pause, reset, setDuration } = useRest()
  const [selected, setSelected] = useState<number | null>(5)

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const radius = 70
  const circumference = 2 * Math.PI * radius
  const progress = (timeLeft / duration) * circumference

  return (
    <div className="space-y-6">
      {/* ⏱ DURACIÓN */}
      <div className="flex flex-wrap items-center gap-3">
        {[5, 10, 15, 20].map((min) => (
          <button
            key={min}
            onClick={() => {
              setSelected(min)
              setDuration(min)
            }}
            className={cn(
              'rounded-lg px-4 py-2 text-sm border transition',
              selected === min
                ? 'border-purple-500 bg-purple-50 text-purple-700'
                : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50',
            )}
          >
            {min} min
          </button>
        ))}

        <span className="text-sm text-gray-400 ml-2">Personalizado:</span>

        <input
          type="number"
          min={1}
          max={60}
          placeholder="min"
          onChange={(e) => {
            const value = Number(e.target.value)
            if (value > 0) {
              setSelected(null)
              setDuration(value)
            }
          }}
          className="w-20 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      {/* 🔲 BLOQUE GRANDE */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 py-8 text-center">
          {/* ⭕ CÍRCULO */}
          <div className="relative h-44 w-44">
            <svg className="h-full w-full rotate-[-90deg]">
              <circle
                cx="50%"
                cy="50%"
                r={radius}
                stroke="#e5e7eb"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="50%"
                cy="50%"
                r={radius}
                stroke="#a855f7"
                strokeWidth="8"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={progress}
                strokeLinecap="round"
                className="transition-all duration-1000 linear"
              />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center text-3xl font-semibold text-purple-600">
              {formatTime(timeLeft)}
            </div>
          </div>

          {/* 🎮 BOTONES */}
          <div className="flex gap-4 mt-8">
            {!isRunning ? (
              <button
                onClick={start}
                className="rounded-lg bg-purple-600 px-6 py-2 text-white shadow hover:bg-purple-700"
              >
                ▶ Iniciar descanso
              </button>
            ) : (
              <button onClick={pause} className="rounded-lg border px-6 py-2">
                Pausar
              </button>
            )}

            <button onClick={reset} className="rounded-lg border px-6 py-2">
              Detener
            </button>
          </div>

          {/* 💜 SUGERENCIAS */}
          <div className="mt-10 w-full px-4 md:px-8">
            <div className="w-full rounded-xl border border-purple-200 bg-purple-50 p-6 text-left">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">
                💡 Sugerencias para tu descanso
              </h3>

              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Apoya bien la espalda y deja los hombros sueltos</li>
                <li>• Silencia notificaciones del móvil</li>
                <li>• Si puedes, sal al exterior y mira algo lejano</li>
                <li>• Cierra los ojos unos minutos y respira pausadamente</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
