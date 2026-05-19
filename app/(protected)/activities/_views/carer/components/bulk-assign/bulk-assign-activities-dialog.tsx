'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import type { Child } from '@/types/api'
import type { CarerActivity } from '../../../../_shared/types'
import { toastSuccess, toastError, toastWarning } from '@/lib/toast-adapters'
import {
  getCarerChildrenAction,
  getCarerActivitiesAction,
  bulkCreateAndAssignChildrenAction,
  bulkAssignActivitiesToChildrenAction,
} from '../../actions'
import type { BulkAssignActivitiesStep, NewChildDraft, AssignedChild } from './types'
import { BulkAssignStepperDesktop } from './bulk-assign-stepper-desktop'
import { BulkAssignStepChildren } from './bulk-assign-step-children'
import { BulkAssignStepActivities } from './bulk-assign-step-activities'
import { BulkAssignStepSummary } from './bulk-assign-step-summary'

interface BulkAssignActivitiesDialogProps {
  open: boolean
  onClose: () => void
  carerId: string
  activities: CarerActivity[]
  onSuccess: () => void
}

function freshDraft(): NewChildDraft {
  return {
    id: crypto.randomUUID(),
    firstName: '',
    lastName: '',
    birthDate: '',
    notes: '',
  }
}

function buildAllChildren(
  selectedIds: Set<string>,
  existingChildren: Child[],
  newChildren: NewChildDraft[],
): AssignedChild[] {
  const existing: AssignedChild[] = existingChildren
    .filter((c) => selectedIds.has(c.childId))
    .map((c) => ({ id: c.childId, displayName: c.fullName, isNew: false }))

  const newValid: AssignedChild[] = newChildren
    .filter((d) => d.firstName && d.lastName)
    .map((d) => ({
      id: d.id,
      displayName: `${d.firstName} ${d.lastName}`,
      isNew: true,
      draft: d,
    }))

  return [...existing, ...newValid]
}

export function BulkAssignActivitiesDialog({
  open,
  onClose,
  carerId,
  activities,
  onSuccess,
}: BulkAssignActivitiesDialogProps) {
  const [currentStep, setCurrentStep] = useState<BulkAssignActivitiesStep>(1)
  const [existingChildren, setExistingChildren] = useState<Child[]>([])
  const [selectedExistingIds, setSelectedExistingIds] = useState<Set<string>>(new Set())
  const [newChildren, setNewChildren] = useState<NewChildDraft[]>([freshDraft()])
  const [assignmentMap, setAssignmentMap] = useState<Record<string, string[]>>({})
  const [isPending, startTransition] = useTransition()
  const prevStepRef = useRef<BulkAssignActivitiesStep>(1)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const router = useRouter()

  useEffect(() => {
    if (!open) return
    getCarerChildrenAction(carerId)
      .then(setExistingChildren)
      .catch((err: unknown) => {
        toastError(
          'Error al cargar children',
          err instanceof Error ? err.message : 'No se pudieron cargar los children',
        )
        setExistingChildren([])
      })
    getCarerActivitiesAction(carerId)
      .then((existing) => {
        const map: Record<string, string[]> = {}
        existing.forEach((act) => {
          if (!act.childId) return
          if (!map[act.childId]) map[act.childId] = []
          if (!map[act.childId].includes(act.activityId)) {
            map[act.childId].push(act.activityId)
          }
        })
        setAssignmentMap(map)
      })
      .catch(() => setAssignmentMap({}))
  }, [open, carerId])

  // Reset on close
  useEffect(() => {
    if (!open) {
      setCurrentStep(1)
      setSelectedExistingIds(new Set())
      setNewChildren([freshDraft()])
      setAssignmentMap({})
      prevStepRef.current = 1
    }
  }, [open])

  const allChildren = buildAllChildren(selectedExistingIds, existingChildren, newChildren)

  function canContinue(): boolean {
    if (currentStep === 1)
      return (
        selectedExistingIds.size > 0 || newChildren.some((c) => c.firstName && c.lastName)
      )
    return true
  }

  function handleNext() {
    if (currentStep === 3) {
      handleConfirm()
      return
    }
    const next = (currentStep + 1) as BulkAssignActivitiesStep
    setDirection('forward')
    prevStepRef.current = currentStep
    setCurrentStep(next)
  }

  function handleBack() {
    if (currentStep === 1) return
    const prev = (currentStep - 1) as BulkAssignActivitiesStep
    setDirection('back')
    prevStepRef.current = currentStep
    setCurrentStep(prev)
  }

  function handleConfirm() {
    const validNewChildren = newChildren.filter((d) => d.firstName && d.lastName)

    startTransition(async () => {
      try {
        // Llamada 1: crear children + asociar existentes (transaccional)
        const childrenResult = await bulkCreateAndAssignChildrenAction({
          newChildren: validNewChildren.map((d) => ({
            firstName: d.firstName,
            lastName: d.lastName,
            ...(d.birthDate ? { birthDate: d.birthDate } : {}),
            ...(d.notes.trim() ? { notes: d.notes.trim() } : {}),
          })),
          existingChildIds: [...selectedExistingIds],
        })

        if (childrenResult.failed.length > 0) {
          toastWarning(
            'Algunos children no se pudieron crear',
            `${childrenResult.failed.length} elemento(s) con errores`,
          )
        }

        // Mapear IDs temporales → IDs reales del backend (mismo orden que newChildren)
        const idMap = new Map(
          validNewChildren.map((d, i) => [
            d.id,
            childrenResult.createdChildren[i]?.id ?? d.id,
          ]),
        )

        // Llamada 2: asignar actividades (solo si hay asignaciones)
        const assignments = allChildren.flatMap((child) => {
          const realChildId = child.isNew ? (idMap.get(child.id) ?? child.id) : child.id
          return (assignmentMap[child.id] ?? []).map((activityId) => ({
            activityId,
            childId: realChildId,
          }))
        })

        if (assignments.length > 0) {
          const activitiesResult = await bulkAssignActivitiesToChildrenAction({
            assignments,
          })
          const failedResults = activitiesResult.results.filter(
            (r) => r.status === 'failed',
          )
          failedResults.forEach((r) => {
            if (r.errorCode === 'USER_ACTIVITY_ALREADY_ASSIGNED_BY_OTHER') {
              toastWarning(
                'Actividad ya asignada',
                'Una actividad ya fue asignada por terapeuta/admin.',
              )
            } else if (r.errorCode === 'CARER_CHILD_RELATIONSHIP_NOT_FOUND') {
              toastWarning(
                'Relación no encontrada',
                'Crea primero la relación con este child.',
              )
            }
          })
        }

        const nNew = childrenResult.createdChildren.length
        const nEx = selectedExistingIds.size
        const nActs = assignments.length
        toastSuccess(
          'Children asignados',
          `${nNew + nEx} child${nNew + nEx !== 1 ? 'ren' : ''} · ${nActs} actividad${nActs !== 1 ? 'es' : ''}`,
        )
        router.refresh()
        onSuccess()
      } catch {
        toastError('Error al guardar', 'No se pudieron guardar las asignaciones.')
      }
    })
  }

  function handleToggleExisting(id: string) {
    setSelectedExistingIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function handleAddNew() {
    setNewChildren((prev) => [...prev, freshDraft()])
  }

  function handleRemoveNew(id: string) {
    setNewChildren((prev) => prev.filter((d) => d.id !== id))
  }

  function handleUpdateNew(id: string, field: keyof NewChildDraft, value: string) {
    setNewChildren((prev) =>
      prev.map((d) => (d.id === id ? { ...d, [field]: value } : d)),
    )
  }

  function handleAddActivity(childId: string, activityId: string) {
    setAssignmentMap((prev) => ({
      ...prev,
      [childId]: [...(prev[childId] ?? []), activityId],
    }))
  }

  function handleRemoveActivity(childId: string, activityId: string) {
    setAssignmentMap((prev) => ({
      ...prev,
      [childId]: (prev[childId] ?? []).filter((id) => id !== activityId),
    }))
  }

  const nextLabel =
    currentStep === 3
      ? isPending
        ? 'Guardando...'
        : 'Confirmar y guardar'
      : currentStep === 2
        ? 'Ver resumen'
        : 'Continuar'

  const stepContent: Record<BulkAssignActivitiesStep, React.ReactNode> = {
    1: (
      <BulkAssignStepChildren
        existingChildren={existingChildren}
        selectedExistingIds={selectedExistingIds}
        newChildren={newChildren}
        onToggleExisting={handleToggleExisting}
        onAddNew={handleAddNew}
        onRemoveNew={handleRemoveNew}
        onUpdateNew={handleUpdateNew}
      />
    ),
    2: (
      <BulkAssignStepActivities
        allChildren={allChildren}
        activities={activities}
        assignmentMap={assignmentMap}
        onAddActivity={handleAddActivity}
        onRemoveActivity={handleRemoveActivity}
      />
    ),
    3: (
      <BulkAssignStepSummary
        allChildren={allChildren}
        assignmentMap={assignmentMap}
        activities={activities}
      />
    ),
  }

  if (!open) return null

  return createPortal(
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[99] bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-modal
        aria-label="Asignar actividades"
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      >
        <div className="relative flex flex-col w-full max-w-[660px] max-h-[88dvh] rounded-2xl bg-white shadow-xl overflow-hidden">
          {/* Header */}
          <div className="shrink-0 flex items-start justify-between px-6 pt-5 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Asignar actividades</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Crea o selecciona children y asígnales actividades
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="ml-4 text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper */}
          <div className="shrink-0 px-6 py-4 border-b border-slate-100">
            <BulkAssignStepperDesktop currentStep={currentStep} />
          </div>

          {/* Step content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <div
              key={currentStep}
              style={{
                animation: `${
                  direction === 'forward' ? 'step-enter-right' : 'step-enter-left'
                } 280ms cubic-bezier(.32,.72,0,1) both`,
              }}
            >
              {stepContent[currentStep]}
            </div>
          </div>

          {/* Footer */}
          <div className="shrink-0 flex items-center justify-between gap-3 px-6 py-4 border-t border-slate-100">
            <div>
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={isPending}
                  className="rounded-xl px-4 py-2 text-sm font-semibold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-35"
                >
                  Atrás
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                disabled={isPending}
                className="rounded-xl px-4 py-2 text-sm font-semibold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-35"
              >
                Cancelar
              </button>
              <button
                type="button"
                style={{
                  background: currentStep === 3 ? '#7c3aed' : '#12172B',
                  color: '#fff',
                }}
                className="rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-35 transition-opacity hover:opacity-85"
                disabled={!canContinue() || isPending}
                onClick={handleNext}
              >
                {nextLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body,
  )
}
