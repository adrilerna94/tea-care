'use client'

import type { ReactNode } from 'react'
import { DialogForm } from '@/components/ui/dialog-form'

export type CreateActivityDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children: ReactNode
}

export default function CreateActivityDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
}: CreateActivityDialogProps) {
  return (
    <DialogForm
      open={open}
      onClose={() => onOpenChange(false)}
      title={title ?? 'Crear actividad'}
      description={description ?? 'Añade una nueva actividad.'}
      className="max-w-3xl"
    >
      {children}
    </DialogForm>
  )
}
