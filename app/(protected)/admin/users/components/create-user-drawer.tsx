'use client'

import type { ReactNode } from 'react'
import { DrawerForm } from '@/components/ui/drawer-form'

export type CreateUserDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children: ReactNode
  // TODO: DrawerForm handles close internally; accepted for API compat but not forwarded
  closeDisabled?: boolean
}

export default function CreateUserDrawer({
  open,
  onOpenChange,
  title,
  description,
  children,
}: CreateUserDrawerProps) {
  return (
    <DrawerForm
      open={open}
      onClose={() => onOpenChange(false)}
      title={title ?? 'Crear usuario'}
      description={description ?? 'Completa los datos del nuevo usuario.'}
    >
      {children}
    </DrawerForm>
  )
}
