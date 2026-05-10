'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { Baby, Clock, Eye, Mail, Trash2, X } from 'lucide-react'
import { cn } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DrawerForm } from '@/components/ui/drawer-form'
import { useMediaQuery } from '@/hooks/use-media-query'
import type { GroupedCarerActivity } from '../../../_shared/types'
import { AssignedByBadge } from '../../../_shared/components/assigned-by-badge'
import { ActivityAvatar } from '../../../_shared/components/activity-avatar'
import { ActivityCategoryIcon } from '../../../_shared/components/activity-category-icon'
import { ActivityStatusBadge } from '../../../_shared/components/activity-status-badge'
import { formatDate } from '../../../_shared/utils'
import { CarerActivitiesChart } from './carer-activities-chart'

export interface CarerDetailPanelProps {
  activity: GroupedCarerActivity | null
  isOpen: boolean
  onClose: () => void
  onRegister: (a: GroupedCarerActivity) => void
  onDeleteActivityAssignment?: (userActivityId: string) => void
  currentUserName?: string
}

const DESCRIPTION_PREVIEW_LIMIT = 150

export function CarerDetailPanel({
  activity,
  isOpen,
  onClose,
  onRegister,
  onDeleteActivityAssignment,
  currentUserName,
}: CarerDetailPanelProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)')

  if (!activity) return null

  if (isDesktop) {
    return (
      <DesktopSlideOver isOpen={isOpen} onClose={onClose}>
        <DetailContent
          activity={activity}
          onClose={onClose}
          onRegister={onRegister}
          showCloseButton
          onDeleteActivityAssignment={onDeleteActivityAssignment}
          currentUserName={currentUserName}
        />
      </DesktopSlideOver>
    )
  }

  return (
    <DrawerForm open={isOpen} onClose={onClose} title={activity.title}>
      <DetailContent
        activity={activity}
        onClose={onClose}
        onRegister={onRegister}
        showCloseButton={false}
        skipHeader
        onDeleteActivityAssignment={onDeleteActivityAssignment}
        currentUserName={currentUserName}
      />
    </DrawerForm>
  )
}

function DesktopSlideOver({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
}) {
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  return (
    <div
      className={cn(
        'fixed inset-0 z-[90] hidden md:block',
        isOpen ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Cerrar panel"
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-slate-900/35 backdrop-blur-[2px] transition-opacity',
          isOpen ? 'opacity-100' : 'opacity-0',
        )}
      />
      <aside
        role="dialog"
        aria-modal="true"
        className={cn(
          'absolute right-0 top-0 flex h-screen w-[480px] max-w-[38vw] flex-col border-l border-slate-200 bg-white shadow-xl transition-transform duration-300',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        {children}
      </aside>
    </div>
  )
}

interface DetailContentProps {
  activity: GroupedCarerActivity
  onClose: () => void
  onRegister: (a: GroupedCarerActivity) => void
  showCloseButton: boolean
  skipHeader?: boolean
  onDeleteActivityAssignment?: (userActivityId: string) => void
  currentUserName?: string
}

function DetailContent({
  activity,
  onClose,
  onRegister,
  showCloseButton,
  skipHeader,
  onDeleteActivityAssignment,
  currentUserName,
}: DetailContentProps) {
  const [descriptionExpanded, setDescriptionExpanded] = useState(false)
  const description = activity.fullDescription ?? ''
  const needsTruncate = description.length > DESCRIPTION_PREVIEW_LIMIT
  const visibleDescription =
    needsTruncate && !descriptionExpanded
      ? `${description.slice(0, DESCRIPTION_PREVIEW_LIMIT)}…`
      : description

  const rep = activity.representativeRow

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        {!skipHeader && (
          <div className="flex items-start gap-3 border-b border-slate-100 bg-slate-50 px-6 py-5">
            <ActivityCategoryIcon categoryName={activity.categoryName} size="lg" />
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-semibold leading-tight text-slate-900">
                {activity.title}
              </h2>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <ActivityStatusBadge status={activity.currentStatus} />
                <span className="text-xs text-slate-500">
                  {activity.categoryName} · {activity.therapistFullName}
                </span>
              </div>
            </div>
            {showCloseButton && (
              <button
                type="button"
                aria-label="Cerrar"
                onClick={onClose}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" strokeWidth={2.25} aria-hidden />
              </button>
            )}
          </div>
        )}

        <div className="flex flex-col gap-6 px-6 py-5">
          <Section title="Progreso" subtitle="Registros realizados por ti">
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Progreso" value={`${activity.progressPercentage}%`} />
              <Stat label="Total registros" value={activity.totalLogs} />
              <Stat
                label="Completados"
                value={activity.completedCount}
                accent="text-emerald-700"
              />
              <Stat
                label="Con ayuda"
                value={activity.withHelpCount}
                accent="text-amber-700"
              />
            </div>
            {activity.totalLogs === 0 ? (
              <p className="mt-3 text-sm text-slate-500">Sin registros aún</p>
            ) : (
              <div className="mt-4">
                <CarerActivitiesChart
                  completedCount={activity.completedCount}
                  withHelpCount={activity.withHelpCount}
                  notCompletedCount={activity.notCompletedCount}
                />
              </div>
            )}
          </Section>

          <Divider />

          <Section
            title="Children asociados"
            subtitle={`${activity.children.length} child${activity.children.length !== 1 ? 'ren' : ''}`}
          >
            <div className="flex flex-col gap-2">
              {activity.children.length === 0 && (
                <p className="text-sm text-slate-500">Sin children asignados</p>
              )}
              {activity.children.map((child) => (
                <div
                  key={child.userActivityId}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Baby
                      className="h-4 w-4 text-slate-400 shrink-0"
                      strokeWidth={2}
                      aria-hidden
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {child.childFullName ?? '—'}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <ActivityStatusBadge status={child.currentStatus} />
                        <span className="text-xs text-slate-500">
                          {child.progressPercentage}% · {child.totalLogs} reg.
                        </span>
                      </div>
                    </div>
                  </div>
                  {onDeleteActivityAssignment &&
                    currentUserName &&
                    child.createdByUsername === currentUserName && (
                      <button
                        type="button"
                        onClick={() => {
                          if (
                            confirm(`¿Eliminar asignación de ${child.childFullName}?`)
                          ) {
                            onDeleteActivityAssignment(child.userActivityId)
                          }
                        }}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                        aria-label={`Eliminar asignación de ${child.childFullName}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                      </button>
                    )}
                </div>
              ))}
            </div>
            <div className="mt-3">
              <Field label="Asignada por">
                {rep.createdByRole ? (
                  <div className="flex items-center gap-2 mt-0.5">
                    <AssignedByBadge
                      role={rep.createdByRole}
                      name={rep.createdByFullName}
                      size="sm"
                    />
                    <span className="text-xs text-slate-500">
                      {formatDate(rep.assignedAt)}
                    </span>
                  </div>
                ) : (
                  <span className="text-slate-500">Sin asignar</span>
                )}
              </Field>
            </div>
          </Section>

          <Divider />

          <Section title="Información">
            <Field label="Objetivo">{activity.objective ?? '—'}</Field>
            {activity.fullDescription && (
              <Field label="Descripción">
                <p className="whitespace-pre-line">{visibleDescription}</p>
                {needsTruncate && (
                  <button
                    type="button"
                    onClick={() => setDescriptionExpanded((v) => !v)}
                    className="mt-1 text-xs font-medium text-slate-700 underline-offset-2 hover:underline"
                  >
                    {descriptionExpanded ? 'Ver menos' : 'Ver más'}
                  </button>
                )}
              </Field>
            )}
            {activity.steps && (
              <Field label="Pasos">
                <ol className="list-decimal space-y-0.5 pl-5">
                  {activity.steps
                    .split('\n')
                    .map((s) => s.replace(/^\s*\d+[.)]\s*/, '').trim())
                    .filter(Boolean)
                    .map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                </ol>
              </Field>
            )}
            {activity.materials && <Field label="Materiales">{activity.materials}</Field>}
            {activity.estimatedMinutes !== null && (
              <Field label="Duración estimada">{activity.estimatedMinutes} min</Field>
            )}
          </Section>

          <Divider />

          <Section title="Terapeuta">
            <div className="flex items-start gap-3">
              <ActivityAvatar fullName={activity.therapistFullName} size="md" />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-900">{activity.therapistFullName}</p>
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Mail className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                  <span className="truncate">{activity.therapistEmail}</span>
                </p>
                {activity.specialtyName && (
                  <Badge variant="secondary" className="mt-2">
                    {activity.specialtyName}
                  </Badge>
                )}
                <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                  Asignada el {formatDate(rep.assignedAt)}
                </p>
              </div>
            </div>
          </Section>

          <Divider />

          <Section title="Último registro">
            {activity.lastLogDate ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <span>{formatDate(activity.lastLogDate)}</span>
                  <span className="text-slate-300">·</span>
                  <ActivityStatusBadge status={activity.currentStatus} />
                </div>
                <p className="text-sm text-slate-700">
                  {activity.lastNotes ?? 'Sin notas'}
                </p>
              </div>
            ) : (
              <p className="text-sm text-slate-500">Sin registros aún</p>
            )}
          </Section>
        </div>
      </div>

      <div className="sticky bottom-0 flex shrink-0 border-t border-slate-100 bg-white px-6 py-4">
        <button
          type="button"
          onClick={() => onRegister(activity)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          <Eye className="h-4 w-4" strokeWidth={2} aria-hidden />
          Registrar actividad
        </button>
      </div>
    </div>
  )
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section className="flex flex-col gap-3">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>
      <div className="text-sm text-slate-700">{children}</div>
    </section>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mb-3 last:mb-0">
      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-slate-700">{children}</dd>
    </div>
  )
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string
  value: ReactNode
  accent?: string
}) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className={cn('mt-1 text-lg font-semibold text-slate-900', accent)}>{value}</p>
    </div>
  )
}

function Divider() {
  return <div className="h-px bg-slate-100" />
}
