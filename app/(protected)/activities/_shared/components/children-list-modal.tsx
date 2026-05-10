'use client'

import { Baby } from 'lucide-react'
import { useMediaQuery } from '@/hooks/use-media-query'
import { DialogForm } from '@/components/ui/dialog-form'
import { DrawerForm } from '@/components/ui/drawer-form'
import { ActivityStatusBadge } from './activity-status-badge'
import type { GroupedChild } from '../types'

interface ChildrenListModalProps {
  isOpen: boolean
  onClose: () => void
  activityTitle: string
  children: GroupedChild[]
}

export function ChildrenListModal({
  isOpen,
  onClose,
  activityTitle,
  children,
}: ChildrenListModalProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const body = (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-slate-500">
        {children.length} child{children.length !== 1 ? 'ren' : ''} asociado
        {children.length !== 1 ? 's' : ''}
      </p>
      <div className="divide-y divide-slate-100">
        {children.map((child) => (
          <div key={child.userActivityId} className="flex items-center gap-3 py-3">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 shrink-0">
              <Baby className="h-4 w-4 text-slate-400" strokeWidth={2} aria-hidden />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">
                {child.childFullName ?? '—'}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <ActivityStatusBadge status={child.currentStatus} />
                <span className="text-xs text-slate-500">
                  {child.progressPercentage}% · {child.totalLogs} registros
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  if (isDesktop) {
    return (
      <DialogForm
        open={isOpen}
        onClose={onClose}
        title={activityTitle}
        description="Children asociados a esta actividad"
      >
        {body}
      </DialogForm>
    )
  }
  return (
    <DrawerForm
      open={isOpen}
      onClose={onClose}
      title={activityTitle}
      description="Children asociados a esta actividad"
    >
      {body}
    </DrawerForm>
  )
}
