'use client'

import type { ReactNode } from 'react'
import { DialogForm } from '@/components/ui/dialog-form'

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
  title,
  description,
  children,
}: CreateUserDialogProps) {
  return (
    <DialogForm
      open={open}
      onClose={() => onOpenChange(false)}
      title={title ?? 'Crear usuario'}
      description={description ?? 'Completa los datos del nuevo usuario.'}
    >
      {children}
    </DialogForm>
  )
}
