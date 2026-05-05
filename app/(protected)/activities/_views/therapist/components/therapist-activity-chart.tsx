'use client'

import { BarChart2 } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

interface TherapistActivityChartProps {
  completedCount: number
  withHelpCount: number
  notCompletedCount: number
  notStartedCount: number
}

const CHART_DATA_CONFIG = [
  { key: 'completedCount', label: 'Completadas', color: '#15803d' },
  { key: 'withHelpCount', label: 'Con ayuda', color: '#a16207' },
  { key: 'notCompletedCount', label: 'No comp.', color: '#b91c1c' },
  { key: 'notStartedCount', label: 'Sin iniciar', color: '#94a3b8' },
] as const

export function TherapistActivityChart({
  completedCount,
  withHelpCount,
  notCompletedCount,
  notStartedCount,
}: TherapistActivityChartProps) {
  const values = { completedCount, withHelpCount, notCompletedCount, notStartedCount }
  const allZero = Object.values(values).every((v) => v === 0)

  if (allZero) {
    return (
      <div className="flex flex-col items-center gap-2 h-[160px] justify-center text-[--text-muted]">
        <BarChart2 className="w-8 h-8" aria-hidden />
        <span className="text-xs">Sin datos aún</span>
      </div>
    )
  }

  const data = CHART_DATA_CONFIG.map((cfg) => ({
    label: cfg.label,
    value: values[cfg.key],
    color: cfg.color,
  }))

  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} barCategoryGap="30%">
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: '#94a3b8' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          cursor={{ fill: 'rgba(0,0,0,0.04)' }}
          contentStyle={{
            borderRadius: 8,
            border: '1px solid #e2e8f0',
            fontSize: 12,
          }}
          formatter={(value) => [value ?? 0, '']}
        />
        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
