'use client'

import { Clock, Eye, Pencil, Trash2, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, type ColumnDef } from '@/components/ui/table'
import { AdherenceBadge, CategoryIcon, FavoriteStar, ProgressBar } from '../../../_shared'
import { DIFFICULTY_BG } from '../constants'
import type { Activity } from '../types'

type ActivitiesTableProps = {
  activities: Activity[]
  onSelect: (activity: Activity) => void
  onEdit: (activity: Activity) => void
  onDelete: (activity: Activity) => void
  onToggleFavorite: (id: string) => void
  pending?: boolean
}

export function ActivitiesTable({
  activities,
  onSelect,
  onEdit,
  onDelete,
  onToggleFavorite,
  pending,
}: ActivitiesTableProps) {
  const columns: ColumnDef<Activity>[] = [
    {
      key: 'activity',
      header: 'Actividad',
      width: '34%',
      render: (activity) => (
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => onSelect(activity)}
            className="block max-w-full truncate text-left font-bold text-slate-950 hover:underline"
          >
            {activity.title}
          </button>
          <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
            {activity.objective}
          </p>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Categoría',
      width: '18%',
      render: (activity) => <CategoryIcon category={activity.category} showLabel />,
    },
    {
      key: 'duration',
      header: 'Duración',
      width: '12%',
      render: (activity) => (
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
          <Clock className="h-4 w-4 text-slate-400" aria-hidden />
          {activity.estimatedMinutes} min
        </span>
      ),
    },
    {
      key: 'difficulty',
      header: 'Nivel',
      width: '11%',
      render: (activity) => (
        <span
          className={`rounded-md px-2 py-1 text-xs font-bold ${DIFFICULTY_BG[activity.difficulty]}`}
        >
          {activity.difficulty}
        </span>
      ),
    },
    {
      key: 'progress',
      header: 'Progreso',
      width: '15%',
      render: (activity) => {
        const value = activity.assignedCount
          ? Math.round((activity.completedCount / activity.assignedCount) * 100)
          : 0
        return (
          <ProgressBar
            value={value}
            label={`${activity.completedCount}/${activity.assignedCount}`}
          />
        )
      },
    },
    {
      key: 'adherence',
      header: 'Adh.',
      width: '10%',
      render: (activity) => <AdherenceBadge value={activity.averageAdherence} />,
    },
  ]

  return (
    <Table
      data={activities}
      columns={columns}
      actionsColumnWidth="15%"
      actions={(activity) => (
        <>
          <FavoriteStar
            active={activity.isFavorite}
            onClick={() => onToggleFavorite(activity.id)}
            disabled={pending}
          />
          <IconButton label="Ver detalle" onClick={() => onSelect(activity)} icon={Eye} />
          <IconButton label="Editar" onClick={() => onEdit(activity)} icon={Pencil} />
          <IconButton
            label="Borrar"
            onClick={() => onDelete(activity)}
            icon={Trash2}
            danger
          />
        </>
      )}
    />
  )
}

function IconButton({
  label,
  onClick,
  icon: Icon,
  danger,
}: {
  label: string
  onClick: () => void
  icon: LucideIcon
  danger?: boolean
}) {
  return (
    <Button
      type="button"
      variant="pill"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`h-9 w-9 px-0 ${danger ? 'text-red-600 hover:bg-red-50 hover:text-red-700' : ''}`}
    >
      <Icon className="h-4 w-4" aria-hidden />
    </Button>
  )
}
