'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Baby, Phone, MapPin, Mail, ClipboardList, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import type { TherapistCarerView } from '@/types/api'
import type { CarerChild } from '../types'
import { formatDate } from '../utils'
import { ActivityAvatar } from './activity-avatar'
import { CarerDetailChart } from './carer-detail-chart'

interface CarerSlideOverProps {
  carer: TherapistCarerView | null
  children: CarerChild[]
  isChildrenLoading: boolean
  isOpen: boolean
  onClose: () => void
  onRemove: (carer: TherapistCarerView) => void
}

export function CarerSlideOver({
  carer,
  children,
  isChildrenLoading,
  isOpen,
  onClose,
  onRemove,
}: CarerSlideOverProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!mounted || !isOpen || !carer) return null

  const fullName = carer.carerFullName ?? `${carer.carerFirstName} ${carer.carerLastName}`
  const hasActivities = carer.totalAssignedActivities > 0
  const location = [
    carer.carerCity,
    carer.carerProvince !== carer.carerCity && carer.carerProvince,
  ]
    .filter(Boolean)
    .join(', ')

  return createPortal(
    <>
      <button
        type="button"
        aria-label="Cerrar"
        className="fixed inset-0 bg-black/20 z-30"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Detalle de ${fullName}`}
        className="fixed inset-y-0 right-0 w-[38%] max-w-[480px] z-40 bg-[--bg-white] shadow-[--shadow-xl] overflow-y-auto flex flex-col"
      >
        {/* Header */}
        <div className="p-6 relative">
          <button
            type="button"
            aria-label="Cerrar"
            className="absolute top-4 right-4 h-8 w-8 flex items-center justify-center rounded-lg border border-[--border] text-[--text-muted] hover:bg-slate-100"
            onClick={onClose}
          >
            <X className="h-4 w-4" aria-hidden />
          </button>

          {/* Avatar + info en fila, alineados a la izquierda */}
          <div className="flex items-center gap-4 pr-10">
            <ActivityAvatar fullName={fullName} size="md" />
            <div className="flex flex-col gap-1 min-w-0">
              <p className="text-lg font-semibold text-[--text-primary] leading-tight">
                {fullName}
              </p>
              <p className="text-sm text-[--text-muted] truncate">{carer.carerEmail}</p>
            </div>
          </div>
        </div>

        <hr className="border-[--border]" />

        {/* Progreso */}
        <div className="p-6 flex flex-col gap-3">
          <div>
            <p className="font-medium text-[--text-primary]">
              Progreso de {carer.carerFirstName}
            </p>
            <p className="text-sm text-[--text-muted]">
              {carer.totalAssignedActivities} actividades asignadas
            </p>
          </div>

          {!hasActivities ? (
            <div className="flex items-center gap-2 py-6 text-[--text-muted]">
              <ClipboardList className="h-5 w-5 shrink-0" aria-hidden />
              <span className="text-sm">Sin actividades asignadas aún</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: `${carer.progressPercentage}%`, label: 'Progreso' },
                  { value: carer.completedActivities, label: 'Completadas' },
                  { value: carer.withHelpActivities, label: 'Con ayuda' },
                  { value: carer.notCompletedActivities, label: 'No completadas' },
                ].map(({ value, label }) => (
                  <div
                    key={label}
                    className="rounded-lg bg-slate-50 p-3 border border-[--border]"
                  >
                    <p className="text-lg font-bold text-[--text-primary]">{value}</p>
                    <p className="text-xs text-[--text-muted]">{label}</p>
                  </div>
                ))}
              </div>
              <CarerDetailChart
                completedActivities={carer.completedActivities}
                withHelpActivities={carer.withHelpActivities}
                notCompletedActivities={carer.notCompletedActivities}
                inProgressActivities={carer.inProgressActivities}
              />
            </>
          )}
        </div>

        <hr className="border-[--border]" />

        {/* Niños a cargo */}
        <div className="p-6 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <p className="font-medium text-[--text-primary]">Niños a cargo</p>
            <Badge className="bg-slate-100 text-slate-600 border-0">
              {children.length}
            </Badge>
          </div>

          {isChildrenLoading ? (
            <div className="flex flex-col gap-2">
              <Skeleton className="h-12 rounded-lg" />
              <Skeleton className="h-12 rounded-lg" />
            </div>
          ) : children.length === 0 ? (
            <p className="text-sm text-[--text-muted]">Sin niños registrados</p>
          ) : (
            <>
              {children.map((child) => (
                <ChildItem key={child.childId} child={child} />
              ))}
              <p className="text-xs italic text-[--text-muted]">
                Las métricas reflejan todas las actividades de estos niños.
              </p>
            </>
          )}
        </div>

        <hr className="border-[--border]" />

        {/* Contacto */}
        <div className="p-6 flex flex-col gap-3">
          <p className="font-medium text-[--text-primary]">Datos de contacto</p>
          <div className="flex flex-col gap-2 text-sm text-[--text-secondary]">
            <ContactRow
              icon={<Phone className="h-4 w-4" />}
              text={carer.carerPhone ?? '—'}
            />
            <ContactRow icon={<MapPin className="h-4 w-4" />} text={location || '—'} />
            <ContactRow icon={<Mail className="h-4 w-4" />} text={carer.carerEmail} />
          </div>
        </div>

        <hr className="border-[--border]" />

        {/* Relación */}
        <div className="p-6 flex flex-col gap-2">
          <p className="font-medium text-[--text-primary]">Relación</p>
          <p>
            <span className="text-[--text-muted]">Asignado el </span>
            {formatDate(carer.assignedAt)}
          </p>
          <p>
            <span className="text-[--text-muted]">Asignado por </span>
            {carer.therapistName || carer.assignedBy || 'Sistema'}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[--text-muted]">Estado</span>
            {carer.isRelationshipActive ? (
              <Badge className="bg-green-100 text-green-700 border-0">Activa</Badge>
            ) : (
              <Badge className="bg-red-100 text-red-700 border-0">Inactiva</Badge>
            )}
          </div>
        </div>

        {/* Sticky footer */}
        <div className="sticky bottom-0 bg-[--bg-white] border-t border-[--border] p-4 mt-auto">
          <Button
            className="w-full rounded-xl bg-red-600 hover:bg-red-700 text-white"
            onClick={() => onRemove(carer)}
          >
            <Trash2 className="mr-2 h-4 w-4" aria-hidden />
            Eliminar relación
          </Button>
        </div>
      </div>
    </>,
    document.body,
  )
}

function ContactRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="text-[--text-muted]">{icon}</span>
      {text}
    </span>
  )
}

function ChildItem({ child }: { child: CarerChild }) {
  const [expanded, setExpanded] = useState(false)
  const longNotes = child.notes && child.notes.length > 80

  return (
    <div className="rounded-lg bg-slate-50 p-3 border border-[--border]">
      <div className="flex items-start gap-2">
        <Baby className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" aria-hidden />
        <div className="min-w-0">
          <p className="font-semibold text-sm text-[--text-primary]">{child.fullName}</p>
          <p className="text-xs text-[--text-muted]">
            {child.birthDate
              ? new Intl.DateTimeFormat('es-ES', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                }).format(new Date(child.birthDate))
              : 'Sin fecha'}
          </p>
          {child.notes && (
            <p className="text-xs text-[--text-secondary] mt-1">
              {longNotes && !expanded ? `${child.notes.slice(0, 80)}…` : child.notes}
              {longNotes && (
                <button
                  type="button"
                  className="ml-1 text-blue-500 hover:underline"
                  onClick={() => setExpanded((e) => !e)}
                >
                  {expanded ? 'Ver menos' : 'Ver más'}
                </button>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
