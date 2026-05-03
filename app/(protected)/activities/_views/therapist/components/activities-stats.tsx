'use client'

import { BarChart3, ClipboardCheck, Heart, ListChecks } from 'lucide-react'
import { StatCard } from '@/components/ui/stat-card'
import type { ActivityStats } from '../types'

export function ActivitiesStats({ stats }: { stats: ActivityStats }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Actividades"
        value={stats.totalActivities}
        hint={`${stats.favoriteActivities} favoritas`}
        icon={ListChecks}
        accent="bg-slate-900"
      />
      <StatCard
        label="Asignaciones"
        value={stats.assignedCount}
        hint="Activas en planes de intervención"
        icon={ClipboardCheck}
        accent="bg-emerald-700"
      />
      <StatCard
        label="Finalización"
        value={`${stats.completionRate}%`}
        hint="Completadas sobre asignadas"
        icon={BarChart3}
        accent="bg-blue-700"
      />
      <StatCard
        label="Adherencia"
        value={`${stats.averageAdherence}%`}
        hint={`${stats.totalLogs} registros familiares`}
        icon={Heart}
        accent="bg-rose-700"
      />
    </div>
  )
}
