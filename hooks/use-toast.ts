'use client'

import { useEffect, useState } from 'react'

export type ToastVariant = 'success' | 'error' | 'info' | 'warning'

export type StatChip = {
  value: number
  label: string
  color: 'green' | 'amber' | 'neutral'
}

export type Toast = {
  id: string
  title: string
  description?: string
  variant: ToastVariant
  duration: number
  action?: { label: string; onClick: () => void }
  statsData?: StatChip[]
}

export type ToastInput = {
  title: string
  description?: string
  variant?: ToastVariant
  duration?: number
  action?: { label: string; onClick: () => void }
  statsData?: StatChip[]
}

type Listener = (toasts: Toast[]) => void

let memoryState: Toast[] = []
const listeners: Listener[] = []

function emit() {
  for (const l of listeners) l(memoryState)
}

export function toast(input: ToastInput): string {
  const id =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `toast-${Date.now()}-${Math.floor(Math.random() * 1e6)}`

  const next: Toast = {
    id,
    title: input.title,
    description: input.description,
    variant: input.variant ?? 'info',
    duration: input.duration ?? 4000,
    action: input.action,
    statsData: input.statsData,
  }
  memoryState = [...memoryState, next]
  emit()
  return id
}

function dismissToast(id: string) {
  memoryState = memoryState.filter((t) => t.id !== id)
  emit()
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>(memoryState)

  useEffect(() => {
    listeners.push(setToasts)
    return () => {
      const idx = listeners.indexOf(setToasts)
      if (idx > -1) listeners.splice(idx, 1)
    }
  }, [])

  return {
    toasts,
    toast,
    dismiss: dismissToast,
  }
}
