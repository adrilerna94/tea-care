'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

const CLOSE_DRAG_PX = 100
const MAX_OFFSET_CAP = 480

export type CreateUserDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children: ReactNode
  /** No cerrar por overlay, X ni gesto de arrastre (p. ej. petición en curso). */
  closeDisabled?: boolean
}

export default function CreateUserDrawer({
  open,
  onOpenChange,
  title = 'Crear usuario',
  description = 'Completa los datos del nuevo usuario.',
  children,
  closeDisabled = false,
}: CreateUserDrawerProps) {
  const [mounted, setMounted] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const draggingRef = useRef(false)
  const dragOffsetRef = useRef(0)
  const startYRef = useRef(0)
  const startOffsetRef = useRef(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    dragOffsetRef.current = dragOffset
  }, [dragOffset])

  useEffect(() => {
    if (!open) {
      setDragOffset(0)
      dragOffsetRef.current = 0
      draggingRef.current = false
      setIsDragging(false)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const close = useCallback(() => {
    if (closeDisabled) return
    onOpenChange(false)
  }, [closeDisabled, onOpenChange])

  const onPointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    draggingRef.current = true
    setIsDragging(true)
    startYRef.current = e.clientY
    startOffsetRef.current = dragOffsetRef.current
  }, [])

  const onPointerMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    const dy = e.clientY - startYRef.current
    const next = Math.min(MAX_OFFSET_CAP, Math.max(0, startOffsetRef.current + dy))
    dragOffsetRef.current = next
    setDragOffset(next)
  }, [])

  const endDrag = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return
      try {
        e.currentTarget.releasePointerCapture(e.pointerId)
      } catch {
        /* ignore */
      }
      draggingRef.current = false
      setIsDragging(false)
      const offset = dragOffsetRef.current
      if (offset > CLOSE_DRAG_PX && !closeDisabled) {
        close()
        dragOffsetRef.current = 0
        setDragOffset(0)
      } else {
        dragOffsetRef.current = 0
        setDragOffset(0)
      }
    },
    [close, closeDisabled],
  )

  if (!mounted || !open) return null

  return createPortal(
    <div className="fixed inset-0 z-[100] md:hidden" role="presentation">
      {closeDisabled ? (
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" aria-hidden />
      ) : (
        <button
          type="button"
          aria-label="Cerrar"
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          onClick={close}
        />
      )}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-user-drawer-title"
        className="absolute bottom-0 left-0 right-0 flex max-h-[92vh] flex-col rounded-t-2xl border border-slate-200 border-b-0 bg-white shadow-lg"
        style={{
          transform: `translateY(${dragOffset}px)`,
          transition: isDragging
            ? 'none'
            : 'transform 0.25s cubic-bezier(0.32, 0.72, 0, 1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex shrink-0 cursor-grab touch-none flex-col items-center pt-3 active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <span className="h-1.5 w-12 rounded-full bg-slate-300" aria-hidden />
        </div>
        <div className="flex items-start justify-between gap-2 border-b border-slate-100 pr-2 pl-4 pb-3 pt-1 sm:gap-3 sm:pr-3 sm:pl-5">
          <div className="min-w-0 pr-1 pt-0.5">
            <h2
              id="create-user-drawer-title"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              {title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{description}</p>
          </div>
          <button
            type="button"
            aria-label="Cerrar"
            disabled={closeDisabled}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:pointer-events-none disabled:opacity-40 sm:h-12 sm:w-12"
            onClick={close}
          >
            <X className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.25} aria-hidden />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-6 pt-2">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  )
}
