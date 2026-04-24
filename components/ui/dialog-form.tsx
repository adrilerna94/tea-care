'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '@/components/ui/button'

export type DialogFormProps = {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  variant?: 'create' | 'edit' | 'delete'
  children: ReactNode
  className?: string
}

export function DialogForm({
  open,
  onClose,
  title,
  description,
  variant,
  children,
  className,
}: DialogFormProps) {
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
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!mounted || !open) return null

  return createPortal(
    <div className="fixed inset-0 z-[100]">
      <button
        type="button"
        aria-label="Cerrar"
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-y-auto p-4 pb-8 pt-[8vh] sm:pt-[10vh]">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialog-form-title"
          className={cn(
            'pointer-events-auto relative flex w-full max-w-lg flex-col rounded-xl border border-slate-200 bg-white shadow-sm',
            className,
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {variant !== 'delete' ? (
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 bg-slate-50 py-4 pl-5 pr-3 rounded-t-xl sm:gap-4 sm:py-5 sm:pl-6 sm:pr-4">
              <div className="min-w-0 pr-1 pt-0.5">
                <h2
                  id="dialog-form-title"
                  className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl"
                >
                  {title}
                </h2>
                {description && (
                  <p className="mt-1 text-sm text-slate-500">{description}</p>
                )}
              </div>
              <button
                type="button"
                aria-label="Cerrar"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 sm:h-12 sm:w-12"
                onClick={onClose}
              >
                <X className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.25} aria-hidden />
              </button>
            </div>
          ) : (
            <button
              type="button"
              aria-label="Cerrar"
              className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
              onClick={onClose}
            >
              <X className="h-5 w-5" strokeWidth={2.25} aria-hidden />
            </button>
          )}
          <div className="px-6 py-5">{children}</div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default DialogForm
