'use client'

import { memo } from 'react'
import type { TherapistCarerView } from '@/types/api'
import type { CarerChild } from '../types'
import { deriveCarerStatus, formatShortDate } from '../utils'
import { ActivityAvatar } from './activity-avatar'
import { ActivityStatusBadge } from './activity-status-badge'
import { ActivityProgressBar } from './activity-progress-bar'
import { CarerChildrenBadge } from './carer-children-badge'

interface CarerRowProps {
  carer: TherapistCarerView
  children: CarerChild[]
  onSelect: (carer: TherapistCarerView) => void
}

export const CarerRow = memo(function CarerRow({
  carer,
  children,
  onSelect,
}: CarerRowProps) {
  const status = deriveCarerStatus(carer)
  const fullName = carer.carerFullName ?? `${carer.carerFirstName} ${carer.carerLastName}`

  return (
    <tr
      className="hover:bg-slate-50 cursor-pointer transition-colors border-b border-[--border] last:border-0"
      onClick={() => onSelect(carer)}
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <ActivityAvatar fullName={fullName} size="sm" />
          <div>
            <p className="font-semibold text-sm text-[--text-primary]">{fullName}</p>
            <p className="text-xs text-[--text-muted]">{carer.carerEmail}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-[--text-secondary]">
        {carer.carerCity ?? carer.carerProvince ?? '-'}
      </td>
      <td className="px-4 py-3">
        <CarerChildrenBadge children={children} compact />
      </td>
      <td className="px-4 py-3 text-center text-sm text-[--text-secondary]">
        {carer.totalAssignedActivities}
      </td>
      <td className="px-4 py-3 min-w-[120px]">
        <div className="flex items-center gap-2">
          <ActivityProgressBar
            value={carer.progressPercentage}
            status={status}
            className="flex-1"
          />
          <span className="text-xs text-[--text-muted] w-8 text-right">
            {carer.progressPercentage}%
          </span>
        </div>
      </td>
      <td className="px-4 py-3">
        <ActivityStatusBadge status={status} />
      </td>
      <td className="px-4 py-3 text-sm text-[--text-secondary]">
        {formatShortDate(carer.assignedAt)}
      </td>
      {/* <td className="px-4 py-3">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            className="h-8 w-8 p-0 rounded-lg"
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation()
              onSelect(carer)
            }}
            aria-label="Ver detalle"
          >
            <Eye className="h-4 w-4" aria-hidden />
          </Button>
          <Button
            variant="ghost"
            className="h-8 w-8 p-0 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 border-0"
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation()
              onRemove(carer)
            }}
            aria-label="Eliminar relación"
          >
            <Trash2 className="h-4 w-4" aria-hidden />
          </Button>
        </div>
      </td> */}
    </tr>
  )
})
