'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

export type CreateUserDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children: ReactNode
}

export default function CreateUserDialog({
  open,
  onOpenChange,
  title = 'Crear usuario',
  description = 'Completa los datos del nuevo usuario.',
  children,
}: CreateUserDialogProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  if (!mounted || !open) return null

  return createPortal(
    <div className="fixed inset-0 z-[100]">
      <button
        type="button"
        aria-label="Cerrar"
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      <div className="pointer-events-none absolute inset-0 flex justify-center overflow-y-auto p-4 pt-[8vh] sm:pt-[10vh]">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-user-dialog-title"
          className="pointer-events-auto relative flex w-full max-w-lg flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 bg-slate-50 pr-3 pl-5 py-4 sm:gap-4 sm:pr-4 sm:pl-6 sm:py-5">
            <div className="min-w-0 pr-1 pt-0.5">
              <h2
                id="create-user-dialog-title"
                className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl"
              >
                {title}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{description}</p>
            </div>
            <button
              type="button"
              aria-label="Cerrar"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 sm:h-12 sm:w-12"
              onClick={() => onOpenChange(false)}
            >
              <X className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.25} aria-hidden />
            </button>
          </div>
          <div className="max-h-[min(72vh,640px)] overflow-y-auto px-6 py-5">
            {children}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
