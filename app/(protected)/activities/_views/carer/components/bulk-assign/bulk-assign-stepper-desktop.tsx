import { Check } from 'lucide-react'
import type { BulkAssignActivitiesStep } from './types'

interface BulkAssignStepperDesktopProps {
  currentStep: BulkAssignActivitiesStep
}

const STEPS: { label: string }[] = [
  { label: 'Crear children' },
  { label: 'Asignar actividades' },
  { label: 'Resumen' },
]

export function BulkAssignStepperDesktop({ currentStep }: BulkAssignStepperDesktopProps) {
  return (
    <div className="flex items-center gap-0 w-full">
      {STEPS.map((step, i) => {
        const stepNum = (i + 1) as BulkAssignActivitiesStep
        const isDone = stepNum < currentStep
        const isActive = stepNum === currentStep
        const isLast = i === STEPS.length - 1

        const circleStyle: React.CSSProperties = isDone
          ? { background: '#7c3aed', borderColor: '#7c3aed', color: '#fff' }
          : isActive
            ? { background: '#12172B', borderColor: '#12172B', color: '#fff' }
            : { background: '#fff', borderColor: '#e2e8f0', color: '#94a3b8' }

        return (
          <div key={step.label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 border text-xs font-semibold transition-colors"
                style={circleStyle}
              >
                {isDone ? (
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden />
                ) : (
                  stepNum
                )}
              </div>
              <span
                className="text-[10px] font-medium whitespace-nowrap"
                style={isDone || isActive ? { color: '#12172B' } : { color: '#94a3b8' }}
              >
                {step.label}
              </span>
            </div>
            {!isLast && (
              <div
                className="flex-1 h-px mx-2 mb-4 transition-colors"
                style={isDone ? { background: '#7c3aed' } : { background: '#e2e8f0' }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
