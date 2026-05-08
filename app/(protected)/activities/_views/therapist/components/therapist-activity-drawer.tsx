'use client'

import { useState, useEffect, useRef } from 'react'
import { X, Baby, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ActivityCategoryIcon } from '../../../components/activity-category-icon'
import { ActivityProgressBar } from '../../../components/activity-progress-bar'
import { ActivityStatusBadge } from '../../../components/activity-status-badge'
import { ActivityAvatar } from '../../../components/activity-avatar'
import { formatShortDate } from '../../../types'
import type { TherapistActivityView } from '../../../types'
import { derivedStatus } from './therapist-activity-row'
import { TherapistActivityChart } from './therapist-activity-chart'

interface TherapistActivityDrawerProps {
  activity: TherapistActivityView | null
  isOpen: boolean
  onClose: () => void
}

function CollapsibleText({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = text.length > 150
  const displayed = isLong && !expanded ? text.slice(0, 150) + '…' : text

  return (
    <span>
      {displayed}
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="ml-1 text-teal-600 text-sm cursor-pointer hover:underline"
        >
          {expanded ? 'Ver menos' : 'Ver más'}
        </button>
      )}
    </span>
  )
}

export function TherapistActivityDrawer({
  activity,
  isOpen,
  onClose,
}: TherapistActivityDrawerProps) {
  const touchStartY = useRef<number>(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  function handleTouchStart(e: React.TouchEvent) {
    touchStartY.current = e.touches[0].clientY
  }

  function handleTouchMove(e: React.TouchEvent) {
    const delta = e.touches[0].clientY - touchStartY.current
    if (delta > 100) onClose()
  }

  if (!activity) return null

  const status = derivedStatus(activity)
  const steps =
    typeof activity.steps === 'string' ? activity.steps.split('\n').filter(Boolean) : null

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/20 z-30 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={activity.title}
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        className={`fixed inset-x-0 bottom-0 z-40 bg-[--bg-white] rounded-t-[1.75rem] max-h-[92dvh] overflow-y-auto shadow-[--shadow-xl] transition-transform duration-300 ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* Pill handle */}
        <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mt-3 mb-2" />

        <div className="flex items-center justify-between px-5 pb-2">
          <span />
          <Button
            variant="ghost"
            onClick={onClose}
            className="h-8 w-8 p-0 rounded-lg border-0"
            aria-label="Cerrar panel"
          >
            <X className="w-4 h-4" aria-hidden />
          </Button>
        </div>

        {/* Header */}
        <div className="px-5 pb-4">
          <ActivityCategoryIcon categoryName={activity.categoryName} size="lg" />
          <h2 className="text-xl font-semibold text-[--text-primary] mt-3">
            {activity.title}
          </h2>
          <div className="flex items-center gap-2 flex-wrap mt-2">
            <ActivityStatusBadge status={status} />
            <Badge variant="outline">{activity.categoryName}</Badge>
          </div>
          <p className="text-sm text-[--text-muted] mt-1">
            {activity.estimatedMinutes ? `${activity.estimatedMinutes} min` : '—'}
          </p>
        </div>

        <div className="border-t border-[--border]" />

        {/* Section 2: Progress */}
        <div className="px-5 py-4">
          <p className="text-sm font-medium text-[--text-secondary]">Progreso medio</p>
          <ActivityProgressBar
            value={activity.avgProgress}
            status={status}
            className="w-full mt-1"
          />
          <p className="text-2xl font-bold text-[--text-primary] mt-2">
            {activity.avgProgress}%
          </p>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <MetricTile
              value={activity.completedCount}
              label="Completadas"
              valueClass="text-green-700"
            />
            <MetricTile
              value={activity.withHelpCount}
              label="Con ayuda"
              valueClass="text-amber-700"
            />
            <MetricTile
              value={activity.notCompletedCount}
              label="No completadas"
              valueClass="text-red-700"
            />
            <MetricTile
              value={activity.notStartedCount}
              label="Sin iniciar"
              valueClass="text-slate-500"
            />
          </div>

          <div className="mt-4">
            <TherapistActivityChart
              completedCount={activity.completedCount}
              withHelpCount={activity.withHelpCount}
              notCompletedCount={activity.notCompletedCount}
              notStartedCount={activity.notStartedCount}
            />
          </div>
        </div>

        <div className="border-t border-[--border]" />

        {/* Section 3: Carer assignments */}
        <div className="px-5 py-4">
          <div className="flex items-center gap-2 mb-3">
            <p className="text-sm font-medium text-[--text-secondary]">Cuidadores</p>
            <Badge>{activity.totalAssigned}</Badge>
          </div>

          {activity.carerAssignments.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-[--text-muted]">
              <Users className="w-10 h-10" aria-hidden />
              <p className="text-sm">Sin cuidadores asignados aún</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activity.carerAssignments.map((assignment) => (
                <div
                  key={assignment.userActivityId}
                  className="rounded-lg bg-slate-50 p-3 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <ActivityAvatar fullName={assignment.carerFullName} size="xs" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[--text-primary] truncate">
                        {assignment.carerFullName}
                      </p>
                      <p className="text-xs text-[--text-muted] truncate">
                        {assignment.carerEmail}
                      </p>
                      {assignment.childFullName && (
                        <p className="text-xs text-blue-500 mt-0.5">
                          <Baby
                            className="w-3 h-3 text-blue-400 inline mr-1"
                            aria-hidden
                          />
                          {assignment.childFullName}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <ActivityStatusBadge status={assignment.currentStatus ?? null} />
                    <p className="text-xs font-medium text-[--text-secondary] mt-1">
                      {assignment.progressPercentage}%
                    </p>
                    <p className="text-xs text-[--text-muted]">
                      {assignment.lastLogDate
                        ? formatShortDate(assignment.lastLogDate)
                        : 'Sin registros'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-[--border]" />

        {/* Section 4: Info */}
        <div className="px-5 py-4">
          <p className="text-sm font-medium text-[--text-secondary] mb-3">Información</p>
          <div className="space-y-3">
            <InfoRow label="Objetivo" value={activity.objective ?? '—'} />
            <div>
              <p className="text-xs uppercase tracking-wide text-[--text-muted] mb-1">
                Descripción
              </p>
              <p className="text-sm text-[--text-secondary]">
                {activity.fullDescription ? (
                  <CollapsibleText text={activity.fullDescription} />
                ) : (
                  '—'
                )}
              </p>
            </div>
            {steps && (
              <div>
                <p className="text-xs uppercase tracking-wide text-[--text-muted] mb-1">
                  Pasos
                </p>
                <ol className="list-decimal pl-4 space-y-1 text-sm text-[--text-secondary]">
                  {steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
            <InfoRow label="Materiales" value={activity.materials ?? '—'} />
            <InfoRow
              label="Duración"
              value={activity.estimatedMinutes ? `${activity.estimatedMinutes} min` : '—'}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-[--bg-white] border-t border-[--border] p-4">
          <p className="text-xs text-[--text-muted] text-center leading-relaxed">
            Para asignar esta actividad a un cuidador, accede a su perfil desde{' '}
            <span className="font-medium text-[--text-secondary]">Mis cuidadores</span>.
          </p>
        </div>
      </div>
    </>
  )
}

function MetricTile({
  value,
  label,
  valueClass,
}: {
  value: number
  label: string
  valueClass: string
}) {
  return (
    <div className="rounded-lg bg-slate-50 p-3 text-center">
      <p className={`text-xl font-bold ${valueClass}`}>{value}</p>
      <p className="text-xs text-[--text-muted] mt-0.5">{label}</p>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-[--text-muted] mb-1">{label}</p>
      <p className="text-sm text-[--text-secondary]">{value}</p>
    </div>
  )
}
