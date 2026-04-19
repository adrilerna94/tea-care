import { Plus } from 'lucide-react'
import { Button, cn } from '@/components/ui/button'

export type CreateButtonProps = {
  onClick: () => void
  label: string
  showIcon?: boolean
  hidden?: boolean
  className?: string
}

export function CreateButton({
  onClick,
  label,
  showIcon = true,
  hidden = false,
  className,
}: CreateButtonProps) {
  return (
    <>
      {/* Desktop: primary Button, visible md+ */}
      <Button
        variant="primary"
        onClick={onClick}
        className={cn('hidden shrink-0 md:inline-flex', className)}
      >
        {showIcon && <Plus className="mr-2 h-4 w-4" strokeWidth={2.2} aria-hidden />}
        {label}
      </Button>

      {/* Mobile: FAB, visible below md */}
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        className={cn(
          'fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))]',
          'z-30 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border',
          'border-slate-800 bg-slate-900 text-white shadow-lg transition hover:bg-slate-800',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300',
          'focus-visible:ring-offset-2 md:hidden',
          hidden && 'pointer-events-none scale-90 opacity-0',
        )}
      >
        <Plus className="h-7 w-7" strokeWidth={2.2} aria-hidden />
      </button>
    </>
  )
}

export default CreateButton
