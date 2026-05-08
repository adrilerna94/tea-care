interface CarersHeaderProps {
  totalVisible: number
  totalAll: number
}

export function CarersHeader({ totalVisible, totalAll }: CarersHeaderProps) {
  return (
    <div>
      <h1 className="text-xl font-semibold text-[--text-primary]">Mis cuidadores</h1>
      <p className="text-sm text-[--text-muted]">
        {totalVisible} de {totalAll} cuidadores
      </p>
    </div>
  )
}
