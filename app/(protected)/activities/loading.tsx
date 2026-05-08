export default function ActivitiesLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">
      {/* Toolbar skeleton */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <div className="h-6 w-36 bg-slate-200 rounded animate-pulse" />
          <div className="h-4 w-28 bg-slate-200 rounded animate-pulse" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-9 w-52 bg-slate-200 rounded-xl animate-pulse" />
          <div className="h-9 w-28 bg-slate-200 rounded-lg animate-pulse" />
          <div className="h-9 w-20 bg-slate-200 rounded-lg animate-pulse" />
        </div>
      </div>

      {/* Stat cards skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-100 bg-white p-4 space-y-2"
          >
            <div className="h-3 w-20 bg-slate-200 rounded animate-pulse" />
            <div className="h-7 w-12 bg-slate-200 rounded animate-pulse" />
          </div>
        ))}
      </div>

      {/* Table skeleton */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="h-11 bg-slate-50 border-b border-slate-100" />
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 px-4 py-3 border-b border-slate-100 last:border-b-0"
          >
            <div className="h-4 w-4 bg-slate-200 rounded animate-pulse shrink-0" />
            <div className="h-8 w-8 bg-slate-200 rounded-lg animate-pulse shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="h-4 w-48 bg-slate-200 rounded animate-pulse" />
              <div className="h-3 w-24 bg-slate-200 rounded animate-pulse" />
            </div>
            <div className="h-4 w-16 bg-slate-200 rounded animate-pulse hidden md:block" />
            <div className="h-2 w-24 bg-slate-200 rounded-full animate-pulse hidden md:block" />
            <div className="h-4 w-8 bg-slate-200 rounded animate-pulse hidden lg:block" />
            <div className="h-7 w-7 bg-slate-200 rounded-lg animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  )
}
