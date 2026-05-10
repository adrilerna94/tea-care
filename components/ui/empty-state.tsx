type EmptyStateProps = {
  title: string
  description?: string
  icon?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function EmptyState({
  title,
  description,
  icon,
  primaryAction,
  secondaryAction,
}: EmptyStateProps) {
  return (
    <section
      aria-label={title}
      className="
          flex w-full flex-col items-center justify-center
          gap-6
          rounded-[28px]
          border border-slate-200
          bg-white
          px-6 py-12
          text-center
          shadow-sm
          md:px-10 md:py-16 md:gap-8
        "
    >
      {icon && <div className="flex items-center justify-center">{icon}</div>}

      <div className="flex max-w-md flex-col items-center gap-2">
        <h2 className="text-xl font-semibold tracking-tight text-slate-900 md:text-2xl">
          {title}
        </h2>

        {description && (
          <p className="text-sm text-slate-500 md:text-base">{description}</p>
        )}
      </div>

      {(primaryAction || secondaryAction) && (
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          {primaryAction}
          {secondaryAction}
        </div>
      )}
    </section>
  )
}
