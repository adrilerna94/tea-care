import { Check } from 'lucide-react'
import type { BulkAssignActivitiesStep } from './types'

interface BulkAssignStepperMobileProps {
  currentStep: BulkAssignActivitiesStep
}

const STEPS: { label: string }[] = [
  { label: 'Crear' },
  { label: 'Actividades' },
  { label: 'Resumen' },
]

export function BulkAssignStepperMobile({ currentStep }: BulkAssignStepperMobileProps) {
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

        const lineStyle: React.CSSProperties = {
          background: isDone ? '#7c3aed' : '#e2e8f0',
        }

        return (
          <div key={step.label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-0.5">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 border text-[10px] font-semibold"
                style={circleStyle}
              >
                {isDone ? (
                  <Check className="w-3 h-3" strokeWidth={2.5} aria-hidden />
                ) : (
                  stepNum
                )}
              </div>
              <span
                className="text-[9px] font-medium whitespace-nowrap"
                style={isDone || isActive ? { color: '#12172B' } : { color: '#94a3b8' }}
              >
                {step.label}
              </span>
            </div>
            {!isLast && (
              <div className="flex-1 h-px mx-1.5 mb-3.5" style={lineStyle} />
            )}
          </div>
        )
      })}
    </div>
  )
}
