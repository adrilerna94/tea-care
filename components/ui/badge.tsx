import type { ReactNode } from 'react'
import { cn } from '@/components/ui/button'

export type BadgeVariant = 'default' | 'secondary' | 'outline'

export type BadgeProps = {
  variant?: BadgeVariant
  className?: string
  children: ReactNode
}

const base =
  'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium leading-none'

function styles(variant: BadgeVariant) {
  if (variant === 'secondary') return 'bg-slate-100 text-slate-700'
  if (variant === 'outline') return 'border border-slate-200 bg-white text-slate-700'
  return 'bg-slate-900 text-white'
}

export function Badge({ variant = 'default', className, children }: BadgeProps) {
  return <span className={cn(base, styles(variant), className)}>{children}</span>
}

export default Badge
