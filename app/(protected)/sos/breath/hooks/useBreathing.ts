'use client'

import { useEffect, useRef, useState } from 'react'

type Phase = 'idle' | 'inhale' | 'hold' | 'exhale'

export function useBreathing() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const phaseIndexRef = useRef(0)

  const PHASES = [
    { name: 'inhale', duration: 4 },
    { name: 'hold', duration: 7 },
    { name: 'exhale', duration: 8 },
  ] as const

  const clear = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const start = () => {
    if (isRunning) return

    clear()
    phaseIndexRef.current = 0

    setPhase('inhale')
    setSecondsLeft(PHASES[0].duration)
    setIsRunning(true)
  }

  const stop = () => {
    clear()
    setIsRunning(false)
    setPhase('idle')
    setSecondsLeft(0)
  }

  useEffect(() => {
    if (!isRunning) return

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1

        phaseIndexRef.current = (phaseIndexRef.current + 1) % PHASES.length

        const next = PHASES[phaseIndexRef.current]

        setPhase(next.name as Phase)
        return next.duration
      })
    }, 1000)

    return () => clear()
  }, [isRunning])

  return {
    phase,
    secondsLeft,
    isRunning,
    start,
    stop,
  }
}
