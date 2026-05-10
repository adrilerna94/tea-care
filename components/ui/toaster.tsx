'use client'

import { useEffect } from 'react'
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from 'lucide-react'
import { useToast, type Toast } from '@/hooks/use-toast'

const VARIANT_CONFIG = {
  success: {
    Icon: CheckCircle2,
    iconBg: 'bg-green-50 dark:bg-green-950',
    titleColor: 'text-green-700 dark:text-green-400',
    bar: 'bg-green-500',
    stripe: 'bg-green-500',
  },
  error: {
    Icon: XCircle,
    iconBg: 'bg-red-50 dark:bg-red-950',
    titleColor: 'text-red-700 dark:text-red-400',
    bar: 'bg-red-500',
    stripe: 'bg-red-500',
  },
  info: {
    Icon: Info,
    iconBg: 'bg-blue-50 dark:bg-blue-950',
    titleColor: 'text-blue-700 dark:text-blue-400',
    bar: 'bg-blue-500',
    stripe: 'bg-blue-500',
  },
  warning: {
    Icon: AlertTriangle,
    iconBg: 'bg-amber-50 dark:bg-amber-950',
    titleColor: 'text-amber-700 dark:text-amber-400',
    bar: 'bg-amber-500',
    stripe: 'bg-amber-500',
  },
} as const

const CHIP_CLASSES = {
  green: 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400',
  amber: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
  neutral: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
} as const

export function Toaster() {
  const { toasts, dismiss } = useToast()

  return (
    <div
      role="region"
      aria-label="Notificaciones"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:right-6 sm:left-auto sm:items-end sm:px-0"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
      ))}
    </div>
  )
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: Toast
  onDismiss: (id: string) => void
}) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), toast.duration)
    return () => clearTimeout(timer)
  }, [toast.id, toast.duration, onDismiss])

  const { Icon, iconBg, titleColor, bar, stripe } = VARIANT_CONFIG[toast.variant]

  return (
    <div
      role="status"
      className="toast-enter pointer-events-auto w-full sm:w-[340px] rounded-[18px] sm:rounded-[14px] bg-white border border-slate-200 dark:bg-[#1e2535] dark:border-[#2d3650] shadow-lg overflow-hidden"
    >
      {/* Desktop accent stripe */}
      <div className={`hidden sm:block h-[3px] ${stripe}`} />

      {/* Body row */}
      <div className="flex items-start gap-3 p-3">
        <div
          className={`shrink-0 grid place-items-center rounded-lg ${iconBg} size-8 sm:size-7`}
        >
          <Icon className={`size-4 ${titleColor}`} aria-hidden />
        </div>

        <div className="flex-1 min-w-0">
          <p className={`text-sm font-bold ${titleColor} truncate`}>{toast.title}</p>
          {toast.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate sm:whitespace-normal mt-0.5">
              {toast.description}
            </p>
          )}

          {/* Stat chips — desktop, success only */}
          {toast.variant === 'success' && toast.statsData && (
            <div className="hidden sm:flex flex-wrap gap-1.5 mt-2">
              {toast.statsData.map((chip) => (
                <span
                  key={chip.label}
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${CHIP_CLASSES[chip.color]}`}
                >
                  <span className="font-bold">{chip.value}</span>
                  {chip.label}
                </span>
              ))}
            </div>
          )}

          {/* Action button — desktop only */}
          {toast.action && (
            <div className="hidden sm:flex justify-end mt-2">
              <button
                type="button"
                onClick={toast.action.onClick}
                className="text-xs font-medium text-slate-700 dark:text-slate-300 underline underline-offset-2 hover:text-slate-900 dark:hover:text-slate-100"
              >
                {toast.action.label}
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onDismiss(toast.id)}
          aria-label="Cerrar notificación"
          className="grid size-6 place-items-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
        >
          <X className="size-4" />
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-[2px] overflow-hidden">
        <div
          className={`h-full origin-left animate-[toast-progress_var(--duration)_linear_forwards] ${bar}`}
          style={{ '--duration': `${toast.duration}ms` } as React.CSSProperties}
        />
      </div>
    </div>
  )
}
