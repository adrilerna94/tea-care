import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/components/ui/button'

export type CardProps = {
  children: ReactNode
  className?: string
}

export type CardHeaderProps = {
  title: string | ReactNode
  actions?: ReactNode
  className?: string
}

export type CardBodyProps = {
  children: ReactNode
  className?: string
}

export type CardFieldProps = {
  icon?: LucideIcon
  label: string
  value: ReactNode
  className?: string
}

export type CardFooterProps = {
  children: ReactNode
  className?: string
}

export function CardHeader({ title, actions, className }: CardHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-between justify-center w-full pt-4 pb-0 px-4',
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-slate-900">
            {title}
          </h3>
        </div>
        {actions && <div className="flex shrink-0 gap-2">{actions}</div>}
      </div>
    </div>
  )
}

export function CardBody({ children, className }: CardBodyProps) {
  return <dl className={cn('flex flex-col gap-4 px-4 py-2', className)}>{children}</dl>
}

export function CardField({ icon: Icon, label, value, className }: CardFieldProps) {
  return (
    <div className={cn('flex gap-3', className)}>
      {Icon && (
        <Icon
          className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
          strokeWidth={2}
          aria-hidden
        />
      )}
      <div className="min-w-0">
        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
          {label}
        </dt>
        <dd className="mt-0.5 break-all text-sm font-medium text-slate-700">{value}</dd>
      </div>
    </div>
  )
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div
      className={cn(
        'mt-auto flex items-center justify-between gap-3 border-t border-slate-100/90 bg-slate-50/40 px-5 py-3.5',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function Card({ children, className }: CardProps) {
  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm ring-1 ring-slate-900/[0.03]',
        className,
      )}
    >
      {children}
    </article>
  )
}
export default Card
