'use client'

import { useState, useCallback, useMemo, useTransition, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X, ChevronLeft, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/components/ui/button'
import { BulkAssignStepper } from './bulk-assign-stepper'
import { BulkAssignStepActivities } from './bulk-assign-step-activities'
import { BulkAssignStepCarers } from './bulk-assign-step-carers'
import { BulkAssignStepSummary } from './bulk-assign-step-summary'
import { toastSuccess, toastError, toastWarning } from '@/lib/toast-adapters'
import type {
  TherapistActivityView,
  CarerWithChildren,
  BulkAssignmentMap,
  BulkAssignStep,
  BulkUpdateActivityRequest,
  ChildOption,
} from '../../../../types'

interface BulkAssignDialogProps {
  open: boolean
  onClose: () => void
  preselectedActivityIds: Set<string>
  activities: TherapistActivityView[]
  carers: CarerWithChildren[]
  onSuccess: () => void
  onBulkUpdate: (dto: BulkUpdateActivityRequest) => void
  initialStep?: 1 | 2
}

const STEP_TITLES: Record<BulkAssignStep, string> = {
  1: 'Selecciona las actividades',
  2: 'Cuidadores y niños por actividad',
  3: 'Resumen y confirmación',
}

export function BulkAssignDialog({
  open,
  onClose,
  preselectedActivityIds,
  activities,
  carers,
  onSuccess,
  onBulkUpdate,
  initialStep,
}: BulkAssignDialogProps) {
  const [, startTransition] = useTransition()
  const [mounted, setMounted] = useState(false)

  const [currentStep, setCurrentStep] = useState<BulkAssignStep>(1)
  const [localSelectedActIds, setLocalSelectedActIds] = useState<Set<string>>(
    new Set(preselectedActivityIds),
  )
  const [assignmentMap, setAssignmentMap] = useState<BulkAssignmentMap>({})
  const [isEditMode, setIsEditMode] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [localCarers, setLocalCarers] = useState<CarerWithChildren[]>(carers)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setCurrentStep(initialStep ?? 1)
    setLocalCarers(carers)
    setLocalSelectedActIds(new Set(preselectedActivityIds))
    const preselected = activities.filter((a) => preselectedActivityIds.has(a.activityId))
    const hasExisting = preselected.some((a) => a.carerAssignments.length > 0)
    setIsEditMode(hasExisting)
    if (hasExisting) {
      const initialMap: BulkAssignmentMap = {}
      preselected.forEach((a) => {
        const carerMap: Record<string, Set<string>> = {}
        a.carerAssignments.forEach((ca) => {
          if (ca.childId) {
            if (!carerMap[ca.carerId]) carerMap[ca.carerId] = new Set<string>()
            carerMap[ca.carerId].add(ca.childId)
          }
        })
        initialMap[a.activityId] = carerMap
      })
      setAssignmentMap(initialMap)
    } else {
      setAssignmentMap({})
    }
    return () => {
      document.body.style.overflow = prev
    }
  }, [open, preselectedActivityIds, initialStep])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    setIsMobile(mq.matches)
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const handleToggleActivity = useCallback((id: string) => {
    setLocalSelectedActIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const handleChildCreated = useCallback((carerId: string, child: ChildOption) => {
    setLocalCarers((prev) =>
      prev.map((c) =>
        c.carerId === carerId ? { ...c, children: [...c.children, child] } : c,
      ),
    )
  }, [])

  const handleToggleChild = useCallback(
    (activityId: string, carerId: string, childId: string) => {
      setAssignmentMap((prev) => {
        const actMap = prev[activityId] ?? {}
        const childSet = new Set(actMap[carerId] ?? [])
        if (childSet.has(childId)) {
          childSet.delete(childId)
        } else {
          childSet.add(childId)
        }
        return {
          ...prev,
          [activityId]: {
            ...actMap,
            [carerId]: childSet,
          },
        }
      })
    },
    [],
  )

  const selectedActivities = useMemo(
    () => activities.filter((a) => localSelectedActIds.has(a.activityId)),
    [activities, localSelectedActIds],
  )

  const hasAnyAssignment = useMemo(() => {
    return selectedActivities.some((a) => {
      const actMap = assignmentMap[a.activityId] ?? {}
      return Object.values(actMap).some((children) => children.size > 0)
    })
  }, [selectedActivities, assignmentMap])

  const flatAssignments = useMemo(() => {
    const result: Array<{ activityId: string; carerId: string; childId: string }> = []
    selectedActivities.forEach((a) => {
      const actMap = assignmentMap[a.activityId] ?? {}
      Object.entries(actMap).forEach(([carerId, children]) => {
        children.forEach((childId) => {
          result.push({ activityId: a.activityId, carerId, childId })
        })
      })
    })
    return result
  }, [selectedActivities, assignmentMap])

  const canContinue: boolean = (() => {
    if (currentStep === 1) return localSelectedActIds.size > 0
    if (currentStep === 2) return hasAnyAssignment
    return hasAnyAssignment
  })()

  const handleStepNext = useCallback(() => {
    if (currentStep < 3) {
      setCurrentStep((prev) => (prev + 1) as BulkAssignStep)
    }
  }, [currentStep])

  const handleStepBack = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as BulkAssignStep)
    }
  }, [currentStep])

  const handleConfirmAssign = useCallback(() => {
    const dtoAssignments = flatAssignments.map(({ activityId, carerId, childId }) => ({
      activityId,
      userId: carerId,
      childId,
    }))
    startTransition(async () => {
      try {
        const therapistId = activities[0]?.therapistId ?? ''
        const n = localSelectedActIds.size
        const m = new Set(flatAssignments.map((a) => a.childId)).size
        const newCount = isEditMode ? 0 : flatAssignments.length
        const updatedCount = isEditMode ? flatAssignments.length : 0
        onBulkUpdate({ createdBy: therapistId, assignments: dtoAssignments })
        toastSuccess(
          'Asignaciones guardadas',
          `${n} actividad${n !== 1 ? 'es' : ''} · ${m} niño${m !== 1 ? 's' : ''} asignado${m !== 1 ? 's' : ''}`,
          [
            { value: newCount, label: 'nuevas', color: 'green' },
            { value: updatedCount, label: 'actualizadas', color: 'amber' },
          ],
        )
        if (flatAssignments.length >= 9) {
          toastWarning(
            'Límite de asignaciones alcanzado',
            'Has llegado al máximo de 9 asignaciones por operación',
          )
        }
        onSuccess()
      } catch {
        toastError(
          'Error al guardar',
          'No se pudieron guardar las asignaciones. Inténtalo de nuevo.',
        )
      }
    })
  }, [
    flatAssignments,
    localSelectedActIds,
    isEditMode,
    onBulkUpdate,
    activities,
    onSuccess,
  ])

  const stepContent = {
    1: (
      <BulkAssignStepActivities
        activities={activities}
        selectedActivityIds={localSelectedActIds}
        preselectedCount={preselectedActivityIds.size}
        onToggle={handleToggleActivity}
      />
    ),
    2: (
      <BulkAssignStepCarers
        selectedActivities={selectedActivities}
        carers={localCarers}
        assignmentMap={assignmentMap}
        onToggleChild={handleToggleChild}
        onCreateChild={handleChildCreated}
      />
    ),
    3: (
      <BulkAssignStepSummary
        selectedActivities={selectedActivities}
        carers={localCarers}
        assignmentMap={assignmentMap}
      />
    ),
  } as const

  if (!mounted || !open || isMobile) return null

  return createPortal(
    <div className="fixed inset-0 z-[100]">
      <button
        type="button"
        aria-label="Cerrar"
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={STEP_TITLES[currentStep]}
          className={cn(
            'pointer-events-auto relative flex flex-col w-full rounded-xl border border-slate-200 bg-white shadow-sm',
            'max-w-[700px] max-h-[85dvh]',
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Fixed header */}
          <div className="flex-none border-b border-slate-100 bg-slate-50 px-6 py-4 rounded-t-xl space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-slate-900">
                  {isEditMode ? 'Editar asignaciones' : STEP_TITLES[currentStep]}
                </h2>
                <p className="text-xs text-[--text-muted] mt-0.5">
                  Paso {currentStep} de 3
                </p>
              </div>
              <button
                type="button"
                aria-label="Cerrar"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100"
                onClick={onClose}
              >
                <X className="h-5 w-5" strokeWidth={2.25} aria-hidden />
              </button>
            </div>
            <BulkAssignStepper currentStep={currentStep} />
          </div>

          {/* Scrollable body */}
          <div className="flex-1 overflow-y-auto px-6 py-5 min-h-0">
            {stepContent[currentStep]}
          </div>

          {/* Fixed footer */}
          <div className="flex-none border-t border-slate-100 px-6 py-4 flex items-center justify-between gap-2 rounded-b-xl">
            <button
              type="button"
              onClick={handleStepBack}
              className={cn(
                'flex items-center gap-1 text-sm font-medium text-[--text-secondary] hover:text-[--text-primary] transition-colors',
                currentStep === 1 && 'invisible',
              )}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden />
              Atrás
            </button>
            <div className="flex items-center gap-2">
              <Button variant="ghost" className="rounded-xl" onClick={onClose}>
                Cancelar
              </Button>
              {currentStep < 3 ? (
                <Button
                  className="rounded-xl min-w-[120px]"
                  onClick={handleStepNext}
                  disabled={!canContinue}
                >
                  Continuar
                </Button>
              ) : (
                <Button
                  className="rounded-xl min-w-[160px]"
                  onClick={handleConfirmAssign}
                  disabled={!canContinue}
                >
                  {isEditMode ? (
                    <>
                      <Save className="w-4 h-4 mr-1.5" aria-hidden />
                      Guardar cambios
                    </>
                  ) : (
                    'Confirmar asignación'
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
