'use client'

import { AlertTriangle } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import type { Activity } from '../types'

type DeleteActivityConfirmProps = {
  activity: Activity | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  pending?: boolean
}

export function DeleteActivityConfirm({
  activity,
  open,
  onOpenChange,
  onConfirm,
  pending,
}: DeleteActivityConfirmProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-red-50 text-red-600">
            <AlertTriangle className="h-5 w-5" aria-hidden />
          </div>
          <AlertDialogTitle>Borrar actividad</AlertDialogTitle>
          <AlertDialogDescription>
            {activity
              ? `Se borrará "${activity.title}" del listado local.`
              : 'Se borrará la actividad seleccionada.'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button type="button" variant="ghost" disabled={pending}>
              Cancelar
            </Button>
          </AlertDialogCancel>
          <Button
            type="button"
            className="bg-red-700 hover:bg-red-800"
            onClick={onConfirm}
            disabled={pending}
          >
            Borrar
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
