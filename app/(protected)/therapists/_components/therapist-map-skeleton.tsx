import { Skeleton } from '@/components/ui/skeleton'

export function TherapistMapSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-10 min-w-[200px] flex-1 rounded-xl" />
        <Skeleton className="h-10 w-32 rounded-xl" />
        <Skeleton className="h-10 w-32 rounded-xl" />
        <Skeleton className="h-10 w-44 rounded-xl" />
        <Skeleton className="h-10 w-10 rounded-xl" />
      </div>
      <Skeleton className="h-[60vh] min-h-[420px] w-full rounded-2xl md:h-[600px]" />
    </div>
  )
}

export default TherapistMapSkeleton
