import { toast } from '@/hooks/use-toast'
import type { StatChip } from '@/hooks/use-toast'

export function toastSuccess(
  title: string,
  description?: string,
  statsData?: StatChip[],
): void {
  toast({ title, description, statsData, variant: 'success', duration: 4500 })
}

export function toastError(
  title: string,
  description?: string,
  action?: { label: string; onClick: () => void },
): void {
  toast({ title, description, action, variant: 'error', duration: 6000 })
}

export function toastInfo(title: string, description?: string): void {
  toast({ title, description, variant: 'info', duration: 4000 })
}

export function toastWarning(title: string, description?: string): void {
  toast({ title, description, variant: 'warning', duration: 5000 })
}
