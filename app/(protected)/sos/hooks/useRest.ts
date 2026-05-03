import { useEffect, useState } from 'react'

export function useRest(initialMinutes = 5) {
  const [duration, setDuration] = useState(initialMinutes * 60)
  const [timeLeft, setTimeLeft] = useState(duration)
  const [isRunning, setIsRunning] = useState(false)

  // 🔔 sonido
  function playSound() {
    const audio = new Audio('/sounds/bell.mp3')
    audio.volume = 0.3
    audio.play()
  }

  // ⏱ reset cuando cambias duración
  useEffect(() => {
    setTimeLeft(duration)
  }, [duration])

  // ⏳ contador
  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          setIsRunning(false)
          playSound()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning])

  // 🎮 controles
  const start = () => setIsRunning(true)
  const pause = () => setIsRunning(false)
  const reset = () => {
    setIsRunning(false)
    setTimeLeft(duration)
  }

  return {
    timeLeft,
    duration,
    isRunning,
    start,
    pause,
    reset,
    setDuration: (min: number) => setDuration(min * 60),
  }
}
