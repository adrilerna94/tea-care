'use client'

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis } from 'recharts'

export interface CarerActivitiesChartProps {
  completedCount: number
  withHelpCount: number
  notCompletedCount: number
}

const COLORS = {
  completed: '#15803d',
  withHelp: '#a16207',
  notCompleted: '#b91c1c',
} as const

export function CarerActivitiesChart({
  completedCount,
  withHelpCount,
  notCompletedCount,
}: CarerActivitiesChartProps) {
  const data = [
    { name: 'Completado', value: completedCount, fill: COLORS.completed },
    { name: 'Con ayuda', value: withHelpCount, fill: COLORS.withHelp },
    { name: 'No completado', value: notCompletedCount, fill: COLORS.notCompleted },
  ]

  return (
    <div className="h-40 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
          <XAxis
            dataKey="name"
            stroke="#94a3b8"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(15,23,42,0.04)' }}
            contentStyle={{
              borderRadius: 8,
              border: '1px solid #e2e8f0',
              fontSize: 12,
            }}
          />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
