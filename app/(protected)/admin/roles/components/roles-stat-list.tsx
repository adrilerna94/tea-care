import { LayoutList, CheckCircle, XCircle, Clock } from 'lucide-react'
import RolesStatCard from './roles-stat-card'
import type { Role } from '../types'

type RolesStatListProps = {
  roles: Role[]
}

export default function RolesStatList({ roles }: RolesStatListProps) {
  const total = roles.length
  const active = roles.filter((r) => r.isActive).length
  const inactive = roles.filter((r) => !r.isActive).length

  const lastUpdated = roles.reduce<string | null>((latest, r) => {
    if (!latest) return r.updatedAt
    return r.updatedAt > latest ? r.updatedAt : latest
  }, null)

  const lastUpdatedLabel = lastUpdated
    ? new Date(lastUpdated).toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '—'

  const stats = [
    { label: 'Total roles', value: total, icon: LayoutList, variant: 'default' as const },
    { label: 'Activos', value: active, icon: CheckCircle, variant: 'green' as const },
    { label: 'Inactivos', value: inactive, icon: XCircle, variant: 'slate' as const },
    {
      label: 'Última actualización',
      value: lastUpdatedLabel,
      icon: Clock,
      variant: 'default' as const,
    },
  ]

  return (
    <>
      {/* Mobile: carrusel horizontal con snap */}
      <div className="mb-6 md:hidden">
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {stats.map((stat) => (
            <div key={stat.label} className="w-[72vw] max-w-[240px] shrink-0 snap-start">
              <RolesStatCard
                label={stat.label}
                value={stat.value}
                icon={stat.icon}
                variant={stat.variant}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: grid */}
      <div className="mb-6 hidden grid-cols-1 gap-3 sm:grid-cols-1 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {stats.map((stat) => (
          <RolesStatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            icon={stat.icon}
            variant={stat.variant}
          />
        ))}
      </div>
    </>
  )
}
