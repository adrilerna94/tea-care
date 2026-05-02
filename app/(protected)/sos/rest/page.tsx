'use client'

import { useState } from 'react'
import { useRest } from './hooks/useRest'
import { cn } from '@/components/ui/button'
import RestTipsCard from './components/rest-tips-card'

export default function RestPage() {
  const { timeLeft, isRunning, start, pause, reset, setDuration } = useRest()

  const [selected, setSelected] = useState(5)

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* ⏱ BOTONES DURACIÓN */}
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

      {/* ⭕ TIMER */}
      <div className="text-4xl font-bold text-center">{formatTime(timeLeft)}</div>

      {/* 🎮 CONTROLES */}
      <div className="flex gap-4 justify-center">
        {!isRunning ? (
          <button onClick={start} className="px-6 py-2 bg-purple-600 text-white rounded">
            ▶ Iniciar
          </button>
        ) : (
          <button onClick={pause} className="px-6 py-2 border rounded">
            Pausar
          </button>
        )}

        <button onClick={reset} className="px-6 py-2 border rounded">
          Detener
        </button>

        <RestTipsCard />
      </div>
    </div>
  )
}
