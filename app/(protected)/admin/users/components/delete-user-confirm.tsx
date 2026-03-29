'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type Ref,
} from 'react'
import { createPortal } from 'react-dom'
import { Loader2, Trash2, X } from 'lucide-react'
import { useMediaQuery } from '@/hooks/use-media-query'

export type DeleteUserConfirmProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  userName: string
  loading?: boolean
  /** Error tras intentar eliminar (p. ej. respuesta del servidor). */
  error?: string | null
}

const CLOSE_DRAG_PX = 100
const MAX_OFFSET_CAP = 480

type DeleteUserMobileSheetProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  userName: string
  loading: boolean
  error: string | null
  cancelRef: Ref<HTMLButtonElement>
}

/**
 * Bottom sheet móvil para confirmar eliminación (estética independiente del drawer de crear/editar).
 */
function DeleteUserMobileSheet({
  open,
  onClose,
  onConfirm,
  userName,
  loading,
  error,
  cancelRef,
}: DeleteUserMobileSheetProps) {
  const [mounted, setMounted] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const draggingRef = useRef(false)
  const dragOffsetRef = useRef(0)
  const startYRef = useRef(0)
  const startOffsetRef = useRef(0)

  const closeDisabled = loading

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

  const close = useCallback(() => {
    if (closeDisabled) return
    onClose()
  }, [closeDisabled, onClose])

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
        <div
          className="absolute inset-0 bg-slate-900/35 backdrop-blur-[3px]"
          aria-hidden
        />
      ) : (
        <button
          type="button"
          aria-label="Cerrar"
          className="absolute inset-0 bg-slate-900/35 backdrop-blur-[3px] transition hover:bg-slate-900/40"
          onClick={close}
        />
      )}

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-mobile-sheet-title"
        aria-describedby="delete-mobile-sheet-desc"
        className="absolute bottom-0 left-0 right-0 flex max-h-[min(92dvh,640px)] flex-col rounded-t-[1.75rem] bg-white shadow-[0_-12px_40px_-12px_rgba(15,23,42,0.12)]"
        style={{
          transform: `translateY(${dragOffset}px)`,
          transition: isDragging
            ? 'none'
            : 'transform 0.28s cubic-bezier(0.32, 0.72, 0, 1)',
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
            disabled={closeDisabled}
            className="absolute right-1 top-0 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 disabled:pointer-events-none disabled:opacity-35"
            onClick={close}
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-2">
          <div className="mx-auto flex max-w-md flex-col items-center text-center">
            <div
              className="mb-6 flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-red-50"
              aria-hidden
            >
              <Trash2 className="h-8 w-8 text-red-500" strokeWidth={1.75} />
            </div>

            <h2
              id="delete-mobile-sheet-title"
              className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-slate-900"
            >
              Eliminar usuario
            </h2>

            <p
              id="delete-mobile-sheet-desc"
              className="mt-4 max-w-[280px] text-[0.9375rem] leading-relaxed text-slate-500"
            >
              ¿Estás seguro de que deseas eliminar a <strong>{userName}</strong>?
            </p>

            <p className="mt-3 text-[0.8125rem] font-medium leading-relaxed text-slate-400">
              Esta acción no se puede deshacer.
            </p>

            {error ? (
              <p
                className="mt-6 w-full rounded-2xl bg-red-50/90 px-4 py-3.5 text-center text-[0.8125rem] leading-relaxed text-red-700"
                role="alert"
              >
                {error}
              </p>
            ) : null}
          </div>

          <div className="mx-auto mt-10 flex w-full max-w-md flex-col gap-2.5">
            <button
              ref={cancelRef}
              type="button"
              disabled={loading}
              className="h-[3.25rem] w-full rounded-2xl border border-slate-200/90 bg-white text-[0.9375rem] font-medium text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:border-slate-300 hover:bg-slate-50/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45"
              onClick={onClose}
            >
              Cancelar
            </button>
            <button
              type="button"
              disabled={loading}
              className="inline-flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-2xl bg-red-600 text-[0.9375rem] font-semibold text-white shadow-sm shadow-red-900/15 transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
              onClick={onConfirm}
            >
              {loading ? (
                <>
                  <Loader2
                    className="h-[1.125rem] w-[1.125rem] shrink-0 animate-spin"
                    aria-hidden
                  />
                  <span>Eliminando…</span>
                </>
              ) : (
                'Eliminar'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

type DeleteUserConfirmModalBodyProps = {
  userName: string
  error: string | null
  loading: boolean
  onConfirm: () => void
  onClose: () => void
  cancelRef: Ref<HTMLButtonElement>
}

function DeleteUserConfirmModalBody({
  userName,
  error,
  loading,
  onConfirm,
  onClose,
  cancelRef,
}: DeleteUserConfirmModalBodyProps) {
  return (
    <>
      <div className="flex flex-col items-center text-center">
        <div
          className="mb-6 flex h-[3.5rem] w-[3.5rem] items-center justify-center rounded-2xl bg-red-100"
          aria-hidden
        >
          <Trash2 className="h-8 w-8 text-red-500" strokeWidth={2} />
        </div>

        <h2
          id="delete-user-confirm-title"
          className="text-xl font-semibold tracking-tight text-slate-900"
        >
          Eliminar usuario
        </h2>

        <p
          id="delete-user-confirm-desc"
          className="mt-4 text-[0.9375rem] leading-relaxed text-slate-500"
        >
          ¿Estás seguro de que deseas eliminar a <strong>{userName}</strong>?
        </p>

        <p className="mt-3 text-[0.9375rem] font-medium text-slate-600">
          Esta acción no se puede deshacer.
        </p>

        {error ? (
          <p
            className="mt-5 w-full rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700"
            role="alert"
          >
            {error}
          </p>
        ) : null}
      </div>

      <div className="mt-10 flex flex-col-reverse gap-3 sm:mt-12 sm:flex-row sm:justify-stretch sm:gap-4">
        <button
          ref={cancelRef}
          type="button"
          disabled={loading}
          className="h-12 w-full rounded-2xl bg-slate-100 px-6 text-sm font-semibold text-slate-800 transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-1"
          onClick={onClose}
        >
          Cancelar
        </button>
        <button
          type="button"
          disabled={loading}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-red-500 px-6 text-sm font-semibold text-white transition hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-1"
          onClick={onConfirm}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden />
              <span>Eliminando…</span>
            </>
          ) : (
            'Eliminar'
          )}
        </button>
      </div>
    </>
  )
}

/**
 * Desktop: modal centrado. Móvil: bottom sheet dedicado.
 */
export default function DeleteUserConfirm({
  open,
  onClose,
  onConfirm,
  userName,
  loading = false,
  error = null,
}: DeleteUserConfirmProps) {
  const [mounted, setMounted] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)
  const isDesktop = useMediaQuery('(min-width: 768px)')

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const id = window.requestAnimationFrame(() => {
      cancelRef.current?.focus()
    })
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !loading) {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.cancelAnimationFrame(id)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, loading, onClose])

  if (!mounted || !open) return null

  if (!isDesktop) {
    return (
      <DeleteUserMobileSheet
        open={open}
        onClose={onClose}
        onConfirm={onConfirm}
        userName={userName}
        loading={loading}
        error={error}
        cancelRef={cancelRef}
      />
    )
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Cerrar"
        disabled={loading}
        className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px] transition enabled:cursor-pointer enabled:hover:bg-slate-900/55 disabled:cursor-default"
        onClick={() => !loading && onClose()}
      />

      <div
        ref={panelRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-user-confirm-title"
        aria-describedby="delete-user-confirm-desc"
        className="relative z-[1] w-full max-w-[500px] rounded-[1.25rem] border border-slate-200/80 bg-white px-6 pb-8 pt-10 shadow-xl shadow-slate-900/[0.08] sm:rounded-3xl sm:px-10 sm:pb-10 sm:pt-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Cerrar"
          disabled={loading}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:opacity-40 sm:right-4 sm:top-4"
          onClick={onClose}
        >
          <X className="h-5 w-5" strokeWidth={2.25} aria-hidden />
        </button>

        <DeleteUserConfirmModalBody
          userName={userName}
          error={error}
          loading={loading}
          onConfirm={onConfirm}
          onClose={onClose}
          cancelRef={cancelRef}
        />
      </div>
    </div>,
    document.body,
  )
}
