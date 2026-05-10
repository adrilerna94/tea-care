'use client'

import type { ReactNode } from 'react'
import { DrawerForm } from '@/components/ui/drawer-form'

export type ActivitiesDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children: ReactNode
}

export default function ActivitiesDrawer({
  open,
  onOpenChange,
  title,
  description,
  children,
}: ActivitiesDrawerProps) {
  return (
    <DrawerForm
      open={open}
      onClose={() => onOpenChange(false)}
      title={title ?? 'Crear actividad'}
      description={description ?? 'Añade una nueva actividad.'}
    >
      {children}
    </DrawerForm>
  )
}
