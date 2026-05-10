'use client'

import type { ReactNode } from 'react'
import { DrawerForm } from '@/components/ui/drawer-form'

export type RolesDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children: ReactNode
}

export default function RolesDrawer({
  open,
  onOpenChange,
  title,
  description,
  children,
}: RolesDrawerProps) {
  return (
    <DrawerForm
      open={open}
      onClose={() => onOpenChange(false)}
      title={title ?? 'Crear rol'}
      description={description ?? 'Completa los datos del nuevo rol.'}
    >
      {children}
    </DrawerForm>
  )
}
