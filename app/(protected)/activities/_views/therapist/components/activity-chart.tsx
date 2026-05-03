'use client'

import { Pie, PieChart } from 'recharts'
import { ChartContainer } from '@/components/ui/chart'
import { CATEGORY_COLORS, CATEGORY_OPTIONS } from '../constants'
import type { Activity } from '../types'

export function ActivityChart({ activities }: { activities: Activity[] }) {
  const totalLogs = activities.reduce((sum, activity) => sum + activity.totalLogs, 0)

  if (totalLogs === 0) {
    return (
      <div className="grid min-h-56 place-items-center rounded-lg border border-dashed border-slate-200 bg-white text-center text-sm text-slate-500">
        Aún no hay registros suficientes para mostrar distribución.
      </div>
    )
  }

  const data = CATEGORY_OPTIONS.map((category) => ({
    category,
    logs: activities
      .filter((activity) => activity.category === category)
      .reduce((sum, activity) => sum + activity.totalLogs, 0),
    fill: CATEGORY_COLORS[category],
  })).filter((item) => item.logs > 0)

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3">
        <h2 className="text-base font-bold text-slate-950">Registros por categoría</h2>
        <p className="text-sm text-slate-500">{totalLogs} registros acumulados</p>
      </div>
      <div className="grid gap-4 md:grid-cols-[minmax(220px,1fr)_minmax(180px,0.8fr)] md:items-center">
        <ChartContainer
          config={{ logs: { label: 'Registros' } }}
          className="h-64 aspect-square"
        >
          <PieChart>
            <Pie
              data={data}
              dataKey="logs"
              nameKey="category"
              innerRadius={62}
              outerRadius={94}
              paddingAngle={3}
              strokeWidth={2}
            />
          </PieChart>
        </ChartContainer>
        <div className="space-y-2">
          {data.map((item) => (
            <div
              key={item.category}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <span className="inline-flex min-w-0 items-center gap-2 text-slate-600">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.fill }}
                />
                <span className="truncate">{item.category}</span>
              </span>
              <span className="font-bold text-slate-900">{item.logs}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
