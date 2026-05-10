'use client'

import { useEffect, useRef, type Ref } from 'react'
import { Loader2, Trash2 } from 'lucide-react'
import { useMediaQuery } from '@/hooks/use-media-query'
import { DialogForm } from '@/components/ui/dialog-form'
import { DrawerForm } from '@/components/ui/drawer-form'

export type DeleteUserConfirmProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  userName: string
  loading?: boolean
  /** Error tras intentar eliminar (p. ej. respuesta del servidor). */
  error?: string | null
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

export default function DeleteUserConfirm({
  open,
  onClose,
  onConfirm,
  userName,
  loading = false,
  error = null,
}: DeleteUserConfirmProps) {
  const cancelRef = useRef<HTMLButtonElement>(null)
  const isDesktop = useMediaQuery('(min-width: 768px)')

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

  const body = (
    <DeleteUserConfirmModalBody
      userName={userName}
      error={error ?? null}
      loading={loading}
      onConfirm={onConfirm}
      onClose={onClose}
      cancelRef={cancelRef}
    />
  )

  if (isDesktop) {
    return (
      <DialogForm open={open} onClose={onClose} title="Eliminar usuario" variant="delete">
        {body}
      </DialogForm>
    )
  }

  return (
    <DrawerForm open={open} onClose={onClose} title="Eliminar usuario" variant="delete">
      {body}
    </DrawerForm>
  )
}
