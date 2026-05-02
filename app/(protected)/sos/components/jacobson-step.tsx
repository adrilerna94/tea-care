'use client'

import { useEffect, useState } from 'react'

export default function JacobsonStep() {
  const STEPS = [
    {
      title: 'Manos y antebrazos',
      instruction: 'Aprieta los puños con fuerza',
      detail: 'Después suelta y siente la diferencia',
      duration: 7,
    },
    {
      title: 'Brazos',
      instruction: 'Dobla los codos, tensiona los bíceps',
      detail: 'Mantén 7s y luego relaja completamente',
      duration: 7,
    },
    {
      title: 'Hombros',
      instruction: 'Sube los hombros hacia las orejas',
      detail: 'Luego déjalos caer con peso',
      duration: 7,
    },
    {
      title: 'Cuello',
      instruction: 'Empuja la cabeza hacia atrás suavemente',
      detail: 'Vuelve al centro y relaja',
      duration: 7,
    },
    {
      title: 'Abdomen',
      instruction: 'Tensa el estómago',
      detail: 'Suelta toda la tensión',
      duration: 7,
    },
    {
      title: 'Piernas y pies',
      instruction: 'Tensa muslos y pies',
      detail: 'Relaja y siente el peso del cuerpo',
      duration: 7,
    },
  ]

  const [currentStep, setCurrentStep] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(STEPS[0].duration)
  const [isRunning, setIsRunning] = useState(false)

  const isFinished = currentStep === STEPS.length - 1 && secondsLeft === 0

  // ⏱ TIMER
  useEffect(() => {
    if (!isRunning) return

    const timeout = setTimeout(() => {
      setSecondsLeft((prev) => prev - 1)
    }, 1000)

    return () => clearTimeout(timeout)
  }, [secondsLeft, isRunning])

  // 🔁 CAMBIO DE PASO (SIN LOOP)
  useEffect(() => {
    if (!isRunning) return

    if (secondsLeft <= 0) {
      if (currentStep === STEPS.length - 1) {
        setIsRunning(false)
        return
      }

      const nextStep = currentStep + 1
      setCurrentStep(nextStep)
      setSecondsLeft(STEPS[nextStep].duration)
    }
  }, [secondsLeft, isRunning, currentStep])

  // 🎮 CONTROLES
  const start = () => {
    setIsRunning(true)
    setCurrentStep(0)
    setSecondsLeft(STEPS[0].duration)
  }

  const stop = () => setIsRunning(false)

  const next = () => {
    if (currentStep === STEPS.length - 1) return
    const nextStep = currentStep + 1
    setCurrentStep(nextStep)
    setSecondsLeft(STEPS[nextStep].duration)
  }

  const prev = () => {
    if (currentStep === 0) return
    const prevStep = currentStep - 1
    setCurrentStep(prevStep)
    setSecondsLeft(STEPS[prevStep].duration)
  }

  const reset = () => {
    setIsRunning(false)
    setCurrentStep(0)
    setSecondsLeft(STEPS[0].duration)
  }

  // 📊 PROGRESS
  const duration = STEPS[currentStep].duration
  const progress = ((duration - secondsLeft) / duration) * 100

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-gray-400">
          PASO {isFinished ? STEPS.length : currentStep + 1} DE {STEPS.length}
        </span>

        <span
          className={`text-xs px-3 py-1 rounded-full ${
            isRunning
              ? 'bg-green-100 text-green-600'
              : isFinished
                ? 'bg-green-100 text-green-600'
                : 'bg-gray-100 text-gray-500'
          }`}
        >
          • {isRunning ? 'En curso' : isFinished ? 'Completado' : 'Pausado'}
        </span>
      </div>

      {/* CONTENIDO */}
      <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 py-16 text-center">
        {/* INICIO */}
        {!isRunning && !isFinished && (
          <>
            <div className="mb-4 text-2xl">▶</div>
            <h2 className="text-lg font-semibold mb-2">Pulsa "Iniciar" para empezar</h2>
            <p className="text-sm text-gray-500">
              Relajación muscular: Tensa y suelta grupos musculares
            </p>
          </>
        )}

        {/* EN CURSO */}
        {isRunning && (
          <>
            <h2 className="text-lg font-semibold mb-2">{STEPS[currentStep].title}</h2>

            <p className="font-medium">{STEPS[currentStep].instruction}</p>

            <p className="text-sm text-gray-500">{STEPS[currentStep].detail}</p>

            <div className="w-full max-w-md mt-6">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-2 bg-green-500"
                  style={{
                    width: `${progress}%`,
                    transition: 'width 1s linear',
                  }}
                />
              </div>

              <p className="text-sm mt-2 text-gray-500">{secondsLeft}s</p>
            </div>
          </>
        )}

        {/* FINAL */}
        {isFinished && (
          <>
            <div className="text-3xl mb-2">🌿</div>

            <h2 className="text-lg font-semibold text-green-600">¡Lo has conseguido!</h2>

            <p className="text-sm text-gray-500 mt-2">
              Has completado la relajación muscular.
            </p>
          </>
        )}
      </div>

      {/* BOTONES */}
      <div className="flex items-center justify-between mt-6">
        <button
          onClick={prev}
          disabled={currentStep === 0}
          className="px-4 py-2 border rounded disabled:opacity-30"
        >
          ← Anterior
        </button>

        <div className="flex gap-3">
          {!isRunning && !isFinished && (
            <button onClick={start} className="px-5 py-2 bg-green-600 text-white rounded">
              ▶ Iniciar
            </button>
          )}

          {isRunning && (
            <button onClick={stop} className="px-5 py-2 border rounded">
              Parar
            </button>
          )}

          {isFinished && (
            <button onClick={reset} className="px-5 py-2 bg-green-600 text-white rounded">
              Repetir
            </button>
          )}

          <button
            onClick={next}
            disabled={currentStep === STEPS.length - 1}
            className="px-5 py-2 border rounded disabled:opacity-30"
          >
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  )
}
