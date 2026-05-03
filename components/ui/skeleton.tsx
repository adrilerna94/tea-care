import { cn } from '@/components/ui/button'

export type SkeletonProps = {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div aria-hidden className={cn('animate-pulse rounded-md bg-slate-200', className)} />
  )
}

export default Skeleton
