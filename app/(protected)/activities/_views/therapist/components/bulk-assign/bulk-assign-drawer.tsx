'use client'

import { useState, useCallback, useMemo, useTransition, useEffect, useRef } from 'react'
import { ChevronLeft, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/components/ui/button'
import { BulkAssignStepperMobile } from './bulk-assign-stepper-mobile'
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

interface BulkAssignDrawerProps {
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
  2: 'Cuidadores y niños',
  3: 'Resumen',
}

export function BulkAssignDrawer({
  open,
  onClose,
  preselectedActivityIds,
  activities,
  carers,
  onSuccess,
  onBulkUpdate,
  initialStep,
}: BulkAssignDrawerProps) {
  const [, startTransition] = useTransition()
  const touchStartY = useRef<number>(0)

  const [currentStep, setCurrentStep] = useState<BulkAssignStep>(1)
  const [localSelectedActIds, setLocalSelectedActIds] = useState<Set<string>>(
    new Set(preselectedActivityIds),
  )
  const [assignmentMap, setAssignmentMap] = useState<BulkAssignmentMap>({})
  const [isEditMode, setIsEditMode] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const prevStepRef = useRef<BulkAssignStep>(currentStep)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const [localCarers, setLocalCarers] = useState<CarerWithChildren[]>(carers)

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
    const mq = window.matchMedia('(min-width: 768px)')
    setIsDesktop(mq.matches)
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    setDirection(currentStep > prevStepRef.current ? 'forward' : 'back')
    prevStepRef.current = currentStep
  }, [currentStep])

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

  function handleTouchStart(e: React.TouchEvent) {
    touchStartY.current = e.touches[0].clientY
  }

  function handleTouchMove(e: React.TouchEvent) {
    const delta = e.touches[0].clientY - touchStartY.current
    if (delta > 100) onClose()
  }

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
        isMobile
      />
    ),
    3: (
      <BulkAssignStepSummary
        selectedActivities={selectedActivities}
        carers={localCarers}
        assignmentMap={assignmentMap}
        isMobile
      />
    ),
  } as const

  if (isDesktop) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/20 z-30 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{ backdropFilter: open ? 'blur(4px)' : undefined }}
        onClick={onClose}
        aria-hidden
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={STEP_TITLES[currentStep]}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        className={`fixed inset-x-0 bottom-0 z-40 bg-[--bg-white] shadow-[--shadow-xl] transition-transform duration-300 flex flex-col ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{
          borderRadius: '28px 28px 0 0',
          maxHeight: '94dvh',
        }}
      >
        {/* Handle */}
        <div className="w-9 h-1 bg-slate-200 rounded-full mx-auto mt-3 mb-0 shrink-0" />

        {/* Header */}
        <div className="shrink-0 px-5 pt-3 pb-3 border-b border-[--border] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[--text-primary]">
                {isEditMode ? 'Editar asignaciones' : STEP_TITLES[currentStep]}
              </h2>
              <p className="text-xs text-[--text-muted]">Paso {currentStep} de 3</p>
            </div>
          </div>
          <BulkAssignStepperMobile currentStep={currentStep} />
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 min-h-0">
          <div
            key={currentStep}
            style={{
              animation: `${direction === 'forward' ? 'step-enter-right' : 'step-enter-left'} 280ms cubic-bezier(.32,.72,0,1) both`,
            }}
          >
            {stepContent[currentStep]}
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-[--border] px-5 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] flex items-center justify-between gap-2">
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
              <button
                type="button"
                onClick={handleStepNext}
                disabled={!canContinue}
                className="rounded-xl px-4 py-2 text-sm font-semibold transition-opacity disabled:opacity-35"
                style={{ background: '#12172B', color: '#ffffff' }}
              >
                Continuar
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmAssign}
                disabled={!canContinue}
                className="rounded-xl px-4 py-2 text-sm font-semibold flex items-center gap-1.5 transition-opacity disabled:opacity-35"
                style={{ background: '#12172B', color: '#ffffff' }}
              >
                {isEditMode ? (
                  <>
                    <Save className="w-4 h-4" aria-hidden />
                    Guardar cambios
                  </>
                ) : (
                  'Confirmar'
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
