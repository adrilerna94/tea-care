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

export type DrawerFormProps = {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  variant?: 'create' | 'edit' | 'delete'
  children: ReactNode
  className?: string
}

const CLOSE_DRAG_PX = 100
const MAX_OFFSET_CAP = 480

export function DrawerForm({
  open,
  onClose,
  title,
  description,
  children,
}: DrawerFormProps) {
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

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const close = useCallback(() => {
    onClose()
  }, [onClose])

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
      if (offset > CLOSE_DRAG_PX) {
        close()
        dragOffsetRef.current = 0
        setDragOffset(0)
      } else {
        dragOffsetRef.current = 0
        setDragOffset(0)
      }
    },
    [close],
  )

  if (!mounted || !open) return null

  return createPortal(
    <div className="fixed inset-0 z-[100] md:hidden" role="presentation">
      <button
        type="button"
        aria-label="Cerrar"
        className="absolute inset-0 bg-slate-900/35 backdrop-blur-[3px]"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-form-title"
        className="absolute bottom-0 left-0 right-0 flex max-h-[min(92dvh,640px)] flex-col rounded-t-[1.75rem] bg-white shadow-[0_-12px_40px_-12px_rgba(15,23,42,0.12)]"
        style={{
          transform: `translateY(${dragOffset}px)`,
          transition: isDragging ? 'none' : 'transform 0.28s cubic-bezier(0.32,0.72,0,1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex shrink-0 cursor-grab touch-none flex-col items-center pb-1 pt-3 active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <span className="h-1 w-9 rounded-full bg-slate-200/90" aria-hidden />
        </div>

        <div className="relative shrink-0 px-5 pb-1 pt-0">
          <button
            type="button"
            aria-label="Cerrar"
            className="absolute right-1 top-0 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            onClick={onClose}
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-2">
          <h2
            id="drawer-form-title"
            className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl"
          >
            {title}
          </h2>
          {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
          {children}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default DrawerForm
