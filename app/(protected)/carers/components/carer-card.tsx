'use client'

import { memo } from 'react'
import { Trash2, ClipboardList, CalendarDays } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { TherapistCarerView } from '@/types/api'
import type { CarerChild } from '../types'
import { deriveCarerStatus, formatShortDate } from '../utils'
import { ActivityAvatar } from './activity-avatar'
import { ActivityStatusBadge } from './activity-status-badge'
import { ActivityProgressBar } from './activity-progress-bar'
import { CarerChildrenBadge } from './carer-children-badge'

interface CarerCardProps {
  carer: TherapistCarerView
  children: CarerChild[]
  onSelect: (carer: TherapistCarerView) => void
  onRemove: (carer: TherapistCarerView) => void
}

export const CarerCard = memo(function CarerCard({
  carer,
  children,
  onSelect,
  onRemove,
}: CarerCardProps) {
  const status = deriveCarerStatus(carer)
  const fullName = carer.carerFullName ?? `${carer.carerFirstName} ${carer.carerLastName}`

  return (
    <div
      className="rounded-xl border border-[--border] bg-[--bg-white] shadow-[--shadow-sm] overflow-hidden cursor-pointer"
      onClick={() => onSelect(carer)}
    >
      <div className="p-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <ActivityAvatar fullName={fullName} />
          <div className="min-w-0">
            <p className="font-semibold text-sm text-[--text-primary] truncate">
              {fullName}
            </p>
            <p className="text-xs text-[--text-muted] truncate">{carer.carerEmail}</p>
            {carer.carerCity && (
              <p className="text-xs text-[--text-muted] truncate">{carer.carerCity}</p>
            )}
          </div>
        </div>
        <Button
          variant="ghost"
          className="h-8 w-8 p-0 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 border-0 shrink-0"
          onClick={(e: React.MouseEvent) => {
            e.stopPropagation()
            onRemove(carer)
          }}
          aria-label="Eliminar relación"
        >
          <Trash2 className="h-4 w-4" aria-hidden />
        </Button>
      </div>

      <div className="px-4 pb-3 border-t border-[--border] pt-3">
        <div className="flex items-center gap-2 mb-2">
          <ActivityProgressBar
            value={carer.progressPercentage}
            status={status}
            className="flex-1"
          />
          <span className="text-xs text-[--text-muted] w-8 text-right">
            {carer.progressPercentage}%
          </span>
        </div>
        <ActivityStatusBadge status={status} />
      </div>

      <div className="px-4 pb-3 border-t border-[--border] pt-3 flex flex-col gap-1.5">
        <CarerChildrenBadge children={children} compact />
        <div className="flex items-center gap-4 text-xs text-[--text-muted]">
          <span className="flex items-center gap-1">
            <ClipboardList className="h-3.5 w-3.5" aria-hidden />
            {carer.totalAssignedActivities} actividades
          </span>
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden />
            {formatShortDate(carer.assignedAt)}
          </span>
        </div>
      </div>

      <div className="px-4 pb-4 border-t border-[--border] pt-3">
        <Button
          className="w-full rounded-xl bg-[--btn-primary-bg] text-[--btn-primary-fg] hover:opacity-90 text-sm py-2"
          onClick={() => onSelect(carer)}
        >
          Ver detalle
        </Button>
      </div>
    </div>
  )
})
