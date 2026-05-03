'use client'

import { ActivityDetail } from './activity-detail'
import { ActivityForm } from './activity-form'
import { DrawerForm } from '@/components/ui/drawer-form'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { useMediaQuery } from '@/hooks/use-media-query'
import type { Activity, ActivityFormValues } from '../types'

type ActivityOverlaysProps = {
  detailActivity: Activity | null
  formActivity: Activity | null | undefined
  mode: 'create' | 'edit' | null
  onCloseDetail: () => void
  onCloseForm: () => void
  onSubmitForm: (values: ActivityFormValues) => void
  onEdit: (activity: Activity) => void
  onDelete: (activity: Activity) => void
  onToggleFavorite: (id: string) => void
  pending?: boolean
}

export function ActivityOverlays({
  detailActivity,
  formActivity,
  mode,
  onCloseDetail,
  onCloseForm,
  onSubmitForm,
  onEdit,
  onDelete,
  onToggleFavorite,
  pending,
}: ActivityOverlaysProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const formOpen = mode !== null
  const formTitle = mode === 'edit' ? 'Editar actividad' : 'Crear actividad'
  const formDescription =
    mode === 'edit'
      ? 'Actualiza la guía terapéutica y sus métricas base.'
      : 'Añade una actividad reutilizable para planes de intervención.'

  if (isDesktop) {
    return (
      <>
        <Sheet
          open={Boolean(detailActivity)}
          onOpenChange={(open) => !open && onCloseDetail()}
        >
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Detalle</SheetTitle>
              <SheetDescription>Información completa de la actividad.</SheetDescription>
            </SheetHeader>
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
              {detailActivity && (
                <ActivityDetail
                  activity={detailActivity}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onToggleFavorite={onToggleFavorite}
                  pending={pending}
                />
              )}
            </div>
          </SheetContent>
        </Sheet>

        <Sheet open={formOpen} onOpenChange={(open) => !open && onCloseForm()}>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{formTitle}</SheetTitle>
              <SheetDescription>{formDescription}</SheetDescription>
            </SheetHeader>
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
              {formOpen && (
                <ActivityForm
                  activity={formActivity ?? null}
                  onSubmit={onSubmitForm}
                  onCancel={onCloseForm}
                  pending={pending}
                />
              )}
            </div>
          </SheetContent>
        </Sheet>
      </>
    )
  }

  return (
    <>
      <DrawerForm
        open={Boolean(detailActivity)}
        onClose={onCloseDetail}
        title="Detalle"
        description="Información completa de la actividad."
      >
        {detailActivity && (
          <ActivityDetail
            activity={detailActivity}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleFavorite={onToggleFavorite}
            pending={pending}
          />
        )}
      </DrawerForm>

      <DrawerForm
        open={formOpen}
        onClose={onCloseForm}
        title={formTitle}
        description={formDescription}
      >
        {formOpen && (
          <ActivityForm
            activity={formActivity ?? null}
            onSubmit={onSubmitForm}
            onCancel={onCloseForm}
            pending={pending}
          />
        )}
      </DrawerForm>
    </>
  )
}
