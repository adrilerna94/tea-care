'use client'

import { memo, useCallback, useState, useEffect, useRef } from 'react'
import { UserRound, Baby, Info, ChevronDown, Plus, X } from 'lucide-react'
import { cn } from '@/components/ui/button'
import { ActivityCategoryIcon } from '../../../../components/activity-category-icon'
import { createChild, ApiError } from '@/lib/api/children'
import type {
  TherapistActivityView,
  CarerWithChildren,
  BulkAssignmentMap,
  ChildOption,
} from '../../../../types'

interface StepCarersProps {
  selectedActivities: TherapistActivityView[]
  carers: CarerWithChildren[]
  assignmentMap: BulkAssignmentMap
  onToggleChild: (activityId: string, carerId: string, childId: string) => void
  onCreateChild?: (carerId: string, child: ChildOption) => void
  isMobile?: boolean
}

export const BulkAssignStepCarers = memo(function BulkAssignStepCarers({
  selectedActivities,
  carers,
  assignmentMap,
  onToggleChild,
  onCreateChild,
  isMobile,
}: StepCarersProps) {
  return (
    <div className="space-y-6">
      {selectedActivities.map((activity) => (
        <ActivityCarerBlock
          key={activity.activityId}
          activity={activity}
          carers={carers}
          assignmentMap={assignmentMap}
          onToggleChild={onToggleChild}
          onCreateChild={onCreateChild}
          isMobile={isMobile}
        />
      ))}
    </div>
  )
})

interface ActivityCarerBlockProps {
  activity: TherapistActivityView
  carers: CarerWithChildren[]
  assignmentMap: BulkAssignmentMap
  onToggleChild: (activityId: string, carerId: string, childId: string) => void
  onCreateChild?: (carerId: string, child: ChildOption) => void
  isMobile?: boolean
}

function ActivityCarerBlock({
  activity,
  carers,
  assignmentMap,
  onToggleChild,
  onCreateChild,
  isMobile,
}: ActivityCarerBlockProps) {
  const activityMap = assignmentMap[activity.activityId] ?? {}
  const selectedCarerCount = Object.values(activityMap).filter(
    (children) => children.size > 0,
  ).length

  const [expandedCarers, setExpandedCarers] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (!isMobile) return
    setExpandedCarers((prev) => {
      const activeCarerIds = Object.entries(activityMap)
        .filter(([, children]) => children.size > 0)
        .map(([carerId]) => carerId)
      const needsExpand = activeCarerIds.some((id) => !prev.has(id))
      if (!needsExpand) return prev
      const next = new Set(prev)
      activeCarerIds.forEach((id) => next.add(id))
      return next
    })
  }, [activityMap, isMobile])

  const handleToggleChild = useCallback(
    (carerId: string, childId: string) => {
      onToggleChild(activity.activityId, carerId, childId)
    },
    [activity.activityId, onToggleChild],
  )

  const handleToggleCarerCheckbox = useCallback(
    (carerId: string) => {
      const selectedChildren = activityMap[carerId]
      if (selectedChildren && selectedChildren.size > 0) {
        const carer = carers.find((c) => c.carerId === carerId)
        if (carer) {
          carer.children.forEach((child) => {
            if (selectedChildren.has(child.childId)) {
              onToggleChild(activity.activityId, carerId, child.childId)
            }
          })
        }
      }
    },
    [activity.activityId, activityMap, carers, onToggleChild],
  )

  const handleToggleExpanded = useCallback((carerId: string) => {
    setExpandedCarers((prev) => {
      const next = new Set(prev)
      if (next.has(carerId)) {
        next.delete(carerId)
      } else {
        next.add(carerId)
      }
      return next
    })
  }, [])

  return (
    <div className="rounded-xl border border-[--border] overflow-hidden">
      {/* Activity header — shared */}
      <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 border-b border-[--border]">
        <ActivityCategoryIcon categoryName={activity.categoryName} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-[--text-primary] truncate">
            {activity.title}
          </p>
        </div>
        <span
          className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full"
          style={
            selectedCarerCount > 0
              ? { background: '#f0fdf4', color: '#15803d' }
              : { background: '#f1f5f9', color: '#94a3b8' }
          }
        >
          {selectedCarerCount > 0
            ? `${selectedCarerCount} cuidador${selectedCarerCount !== 1 ? 'es' : ''} seleccionado${selectedCarerCount !== 1 ? 's' : ''}`
            : 'Sin cuidadores aún'}
        </span>
      </div>

      {isMobile ? (
        /* ── MOBILE: vertical accordion ── */
        <div className="divide-y divide-[--border]">
          {carers.map((carer) => {
            const selectedChildren = activityMap[carer.carerId] ?? new Set<string>()
            const isCarerActive = selectedChildren.size > 0
            const isDisabled = carer.children.length === 0 && !onCreateChild
            const isExpanded = expandedCarers.has(carer.carerId)
            const alreadyAssigned = activity.carerAssignments.some(
              (a) => a.carerId === carer.carerId,
            )
            const alreadyAssignedChildIds = new Set(
              activity.carerAssignments
                .filter((a) => a.carerId === carer.carerId && a.childId != null)
                .map((a) => a.childId as string),
            )

            return (
              <div
                key={carer.carerId}
                className={cn('last:border-0', isDisabled && 'pointer-events-none')}
                style={{
                  background: isCarerActive ? '#f0fdf4' : '#ffffff',
                  opacity: isDisabled ? 0.4 : 1,
                }}
              >
                {/* Carer header row */}
                <div
                  role="button"
                  tabIndex={isDisabled ? -1 : 0}
                  aria-expanded={isExpanded}
                  onClick={() => !isDisabled && handleToggleExpanded(carer.carerId)}
                  onKeyDown={(e) => {
                    if (!isDisabled && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault()
                      handleToggleExpanded(carer.carerId)
                    }
                  }}
                  className="min-h-[48px] px-3 flex items-center gap-3 cursor-pointer select-none"
                >
                  {/* Checkbox — inline style to bypass Tailwind purge */}
                  <button
                    type="button"
                    disabled={isDisabled}
                    onClick={(e) => {
                      e.stopPropagation()
                      if (!isDisabled) handleToggleCarerCheckbox(carer.carerId)
                    }}
                    className="w-4 h-4 rounded-[5px] border-2 flex items-center justify-center shrink-0 transition-colors"
                    style={
                      isCarerActive
                        ? {
                            borderColor: '#7c3aed',
                            background: '#7c3aed',
                            cursor: 'pointer',
                          }
                        : {
                            borderColor: '#cbd5e1',
                            background: '#ffffff',
                            cursor: 'pointer',
                          }
                    }
                    aria-label={`${isCarerActive ? 'Deseleccionar' : 'Seleccionar'} ${carer.carerFullName}`}
                  >
                    {isCarerActive && (
                      <svg
                        className="w-2.5 h-2.5 text-white"
                        viewBox="0 0 10 8"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M1 4l3 3 5-6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>

                  {/* Avatar */}
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: '#f1f5f9' }}
                  >
                    <UserRound className="w-3.5 h-3.5 text-slate-400" aria-hidden />
                  </div>

                  {/* Name */}
                  <span className="text-sm font-medium text-[--text-primary] flex-1 truncate">
                    {carer.carerFullName}
                  </span>

                  {/* Already assigned badge */}
                  {alreadyAssigned && (
                    <span
                      className="text-[10px] font-medium px-1.5 py-0.5 rounded-full shrink-0"
                      style={{ color: '#1d4ed8', background: '#eff6ff' }}
                    >
                      Ya asignado
                    </span>
                  )}

                  {/* No children note */}
                  {isDisabled && (
                    <div className="flex items-center gap-1 shrink-0">
                      <Info className="w-3.5 h-3.5 text-red-400" aria-hidden />
                      <span className="text-xs text-[--text-muted]">Sin niños</span>
                    </div>
                  )}

                  {/* Chevron */}
                  {!isDisabled && (
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0',
                        isExpanded && 'rotate-180',
                      )}
                      aria-hidden
                    />
                  )}
                </div>

                {/* Children panel — inline style for background */}
                {isExpanded && (
                  <div style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
                    {carer.children.map((child) => {
                      const isChildSelected = selectedChildren.has(child.childId)
                      const isChildAlreadyAssigned = alreadyAssignedChildIds.has(
                        child.childId,
                      )
                      return (
                        <button
                          key={child.childId}
                          type="button"
                          onClick={() => handleToggleChild(carer.carerId, child.childId)}
                          className="flex items-center gap-2 w-full text-left px-3 py-2.5"
                          style={{ paddingLeft: '36px' }}
                        >
                          <div
                            className="w-[15px] h-[15px] rounded-[4px] border-2 flex items-center justify-center shrink-0 transition-colors"
                            style={
                              isChildSelected
                                ? { borderColor: '#15803d', background: '#15803d' }
                                : { borderColor: '#cbd5e1', background: '#ffffff' }
                            }
                          >
                            {isChildSelected && (
                              <svg
                                className="w-2 h-2 text-white"
                                viewBox="0 0 10 8"
                                fill="none"
                                aria-hidden
                              >
                                <path
                                  d="M1 4l3 3 5-6"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </div>
                          <Baby
                            className="w-3.5 h-3.5 text-green-600 shrink-0"
                            aria-hidden
                          />
                          <span className="text-xs text-[--text-primary]">
                            {child.childFullName}
                          </span>
                          {isChildAlreadyAssigned && (
                            <span
                              className="text-[10px] font-medium px-1.5 py-0.5 rounded-full leading-none shrink-0"
                              style={{ color: '#1d4ed8', background: '#eff6ff' }}
                            >
                              Ya asignado
                            </span>
                          )}
                        </button>
                      )
                    })}
                    {onCreateChild && (
                      <NewChildInlineForm
                        carerId={carer.carerId}
                        onCreated={(child) => onCreateChild(carer.carerId, child)}
                        isMobile
                      />
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <>
          {/* ── DESKTOP: column headers + 4-col grid rows (unchanged) ── */}
          <div
            className="grid items-center px-2 py-2 bg-slate-50 border-b border-[--border] text-[10px] font-semibold uppercase tracking-wide text-[--text-muted]"
            style={{ gridTemplateColumns: '44px 1fr 1px 1fr' }}
          >
            <div />
            <div className="flex items-center gap-1.5">
              <UserRound className="w-3 h-3 text-blue-700" aria-hidden />
              <span className="text-blue-700">Cuidador</span>
            </div>
            <div className="self-stretch bg-[--border]" />
            <div className="flex items-center gap-1.5 pl-3">
              <Baby className="w-3 h-3 text-green-700" aria-hidden />
              <span className="text-green-700">Niños asociados</span>
            </div>
          </div>

          <div className="divide-y divide-[--border]">
            {carers.map((carer) => {
              const selectedChildren = activityMap[carer.carerId] ?? new Set<string>()
              const isCarerActive = selectedChildren.size > 0
              const alreadyAssigned = activity.carerAssignments.some(
                (a) => a.carerId === carer.carerId,
              )
              const alreadyAssignedChildIds = new Set(
                activity.carerAssignments
                  .filter((a) => a.carerId === carer.carerId && a.childId != null)
                  .map((a) => a.childId as string),
              )

              return (
                <CarerRow
                  key={carer.carerId}
                  carer={carer}
                  selectedChildren={selectedChildren}
                  isCarerActive={isCarerActive}
                  alreadyAssigned={alreadyAssigned}
                  alreadyAssignedChildIds={alreadyAssignedChildIds}
                  onToggleCarerCheckbox={handleToggleCarerCheckbox}
                  onToggleChild={handleToggleChild}
                  onCreateChild={onCreateChild}
                />
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

interface CarerRowProps {
  carer: CarerWithChildren
  selectedChildren: Set<string>
  isCarerActive: boolean
  alreadyAssigned: boolean
  alreadyAssignedChildIds: Set<string>
  onToggleCarerCheckbox: (carerId: string) => void
  onToggleChild: (carerId: string, childId: string) => void
  onCreateChild?: (carerId: string, child: ChildOption) => void
}

function CarerRow({
  carer,
  selectedChildren,
  isCarerActive,
  alreadyAssigned,
  alreadyAssignedChildIds,
  onToggleCarerCheckbox,
  onToggleChild,
  onCreateChild,
}: CarerRowProps) {
  const isDisabled = carer.children.length === 0 && !onCreateChild
  return (
    <div
      className="grid items-stretch transition-colors"
      style={{
        gridTemplateColumns: '44px 1fr 1px 1fr',
        background: isCarerActive ? '#f0fdf4' : undefined,
        opacity: isDisabled ? 0.45 : 1,
        cursor: isDisabled ? 'not-allowed' : 'default',
      }}
    >
      <div className="flex items-center justify-center">
        <button
          type="button"
          disabled={isDisabled}
          onClick={() => !isDisabled && onToggleCarerCheckbox(carer.carerId)}
          className="w-4 h-4 rounded-[5px] border-2 flex items-center justify-center transition-colors"
          style={
            isCarerActive
              ? { borderColor: '#7c3aed', background: '#7c3aed', cursor: 'pointer' }
              : {
                  borderColor: '#cbd5e1',
                  background: '#fff',
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                }
          }
          aria-label={`${isCarerActive ? 'Deseleccionar' : 'Seleccionar'} ${carer.carerFullName}`}
        >
          {isCarerActive && (
            <svg
              className="w-2.5 h-2.5 text-white"
              viewBox="0 0 10 8"
              fill="none"
              aria-hidden
            >
              <path
                d="M1 4l3 3 5-6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>

      <div className="flex items-center gap-2 py-3 pr-2">
        <UserRound className="w-4 h-4 text-[--text-muted] shrink-0" aria-hidden />
        <div className="min-w-0">
          <p className="text-sm font-medium text-[--text-primary] truncate">
            {carer.carerFullName}
          </p>
          {alreadyAssigned && (
            <span className="text-[10px] font-medium text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded-full">
              Ya asignado
            </span>
          )}
        </div>
      </div>

      <div className="self-stretch bg-[--border]" />

      <div className="py-2.5 pl-3 pr-2">
        {carer.children.length === 0 && !onCreateChild ? (
          <div className="flex items-center gap-1.5 py-0.5">
            <Info className="w-3.5 h-3.5 text-red-400 shrink-0" aria-hidden />
            <span className="text-xs text-[--text-muted]">Sin niños asociados</span>
          </div>
        ) : (
          <div className="space-y-1.5">
            {carer.children.map((child) => {
              const isChildSelected = selectedChildren.has(child.childId)
              const isChildAlreadyAssigned = alreadyAssignedChildIds.has(child.childId)
              return (
                <button
                  key={child.childId}
                  type="button"
                  onClick={() => onToggleChild(carer.carerId, child.childId)}
                  className="flex items-center gap-2 w-full text-left"
                >
                  <div
                    className="w-[15px] h-[15px] rounded-[4px] border-2 flex items-center justify-center shrink-0 transition-colors"
                    style={
                      isChildSelected
                        ? { borderColor: '#15803d', background: '#15803d' }
                        : { borderColor: '#cbd5e1', background: '#fff' }
                    }
                  >
                    {isChildSelected && (
                      <svg
                        className="w-2 h-2 text-white"
                        viewBox="0 0 10 8"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M1 4l3 3 5-6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                  <Baby className="w-3.5 h-3.5 text-green-600 shrink-0" aria-hidden />
                  <span className="text-xs text-[--text-primary]">
                    {child.childFullName}
                  </span>
                  {isChildAlreadyAssigned && (
                    <span className="text-[10px] font-medium text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded-full leading-none">
                      Ya asignado
                    </span>
                  )}
                </button>
              )
            })}
            {onCreateChild && (
              <NewChildInlineForm
                carerId={carer.carerId}
                onCreated={(child) => onCreateChild(carer.carerId, child)}
              />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Inline form to create a child without leaving the dialog ──────────────────

interface NewChildInlineFormProps {
  carerId: string
  onCreated: (child: ChildOption) => void
  isMobile?: boolean
}

function NewChildInlineForm({ carerId, onCreated, isMobile }: NewChildInlineFormProps) {
  const [open, setOpen] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const firstRef = useRef<HTMLInputElement>(null)

  function handleOpen() {
    setOpen(true)
    setFirstName('')
    setLastName('')
    setBirthDate('')
    setError(null)
    setTimeout(() => firstRef.current?.focus(), 50)
  }

  function handleCancel() {
    setOpen(false)
    setError(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!firstName.trim() || !lastName.trim() || !birthDate) return
    setIsSubmitting(true)
    setError(null)
    try {
      const dto = await createChild({ carerId, firstName, lastName, birthDate })
      onCreated({
        childId: dto.id,
        childFullName: `${dto.firstName} ${dto.lastName}`,
        firstName: dto.firstName,
        lastName: dto.lastName,
        birthDate: dto.birthDate,
      })
      setOpen(false)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Error al crear el niño')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputCls =
    'w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-800 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400'

  if (!open) {
    return (
      <button
        type="button"
        onClick={handleOpen}
        className="flex items-center gap-1 text-[11px] font-medium text-violet-600 hover:text-violet-700 transition-colors mt-1"
        style={isMobile ? { paddingLeft: '36px' } : undefined}
      >
        <Plus className="w-3 h-3" aria-hidden />
        Nuevo niño
      </button>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-2 rounded-lg border border-violet-200 bg-violet-50 p-2.5 space-y-2"
      style={isMobile ? { marginLeft: '36px' } : undefined}
    >
      <div className={isMobile ? 'space-y-1.5' : 'grid grid-cols-2 gap-1.5'}>
        <div>
          <label className="text-[10px] font-medium text-slate-500 mb-0.5 block">
            Nombre <span className="text-red-400">*</span>
          </label>
          <input
            ref={firstRef}
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Nombre"
            maxLength={50}
            required
            className={inputCls}
          />
        </div>
        <div>
          <label className="text-[10px] font-medium text-slate-500 mb-0.5 block">
            Apellidos <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Apellidos"
            maxLength={50}
            required
            className={inputCls}
          />
        </div>
        <div className={isMobile ? '' : 'col-span-2'}>
          <label className="text-[10px] font-medium text-slate-500 mb-0.5 block">
            Fecha de nacimiento <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            max={new Date().toISOString().slice(0, 10)}
            required
            className={inputCls}
          />
        </div>
      </div>

      {error && (
        <p className="text-[11px] text-red-600">{error}</p>
      )}

      <div className="flex items-center justify-end gap-2 pt-0.5">
        <button
          type="button"
          onClick={handleCancel}
          disabled={isSubmitting}
          className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-700 disabled:opacity-50"
        >
          <X className="w-3 h-3" aria-hidden />
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting || !firstName.trim() || !lastName.trim() || !birthDate}
          className="rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white disabled:opacity-40 transition-opacity"
          style={{ background: '#7c3aed' }}
        >
          {isSubmitting ? 'Creando…' : 'Crear niño'}
        </button>
      </div>
    </form>
  )
}
