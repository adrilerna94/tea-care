'use client'

import { useState } from 'react'
import { useRest } from '../hooks/useRest'
import { cn } from '@/components/ui/button'

export default function RestTimer() {
  const { timeLeft, isRunning, start, pause, reset, setDuration } = useRest()
  const [selected, setSelected] = useState(5)

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* ⏱ DURACIÓN */}
      <div className="flex flex-wrap gap-3">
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
      </div>

      {/* 🔲 BLOQUE GRANDE (igual que relajación) */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 py-16 text-center">
          {/* ⭕ CÍRCULO */}
          <div className="flex h-44 w-44 items-center justify-center rounded-full border-4 border-purple-400 text-purple-600 text-3xl font-semibold">
            {formatTime(timeLeft)}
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

          {/* 💡 CONSEJO */}
          <div className="max-w-md mt-8 text-center text-sm text-gray-600">
            Apoya la espalda, relaja los hombros y respira suavemente.
          </div>
        </div>
      </div>
    </div>
  )
}
