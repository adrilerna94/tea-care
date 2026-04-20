'use client'

import type { ReactNode } from 'react'
import { DialogForm } from '@/components/ui/dialog-form'

export type RolesDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children: ReactNode
}

export default function RolesDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
}: RolesDialogProps) {
  return (
    <DialogForm
      open={open}
      onClose={() => onOpenChange(false)}
      title={title ?? 'Crear rol'}
      description={description ?? 'Completa los datos del nuevo rol.'}
    >
      {children}
    </DialogForm>
  )
}
