'use client'

import { Check } from 'lucide-react'
import type { BulkAssignStep } from '../../../../types'

interface BulkAssignStepperMobileProps {
  currentStep: BulkAssignStep
}

const STEPS = [
  { label: 'Actividades' },
  { label: 'Cuidadores' },
  { label: 'Resumen' },
]

export function BulkAssignStepperMobile({ currentStep }: BulkAssignStepperMobileProps) {
  return (
    <div className="flex items-center gap-0 w-full">
      {STEPS.map((step, i) => {
        const stepNum = (i + 1) as BulkAssignStep
        const isDone   = stepNum < currentStep
        const isActive = stepNum === currentStep
        const isLast   = i === STEPS.length - 1

        const circleStyle: React.CSSProperties = isDone
          ? { background: '#7c3aed', borderColor: '#7c3aed', color: '#ffffff' }
          : isActive
          ? { background: '#12172B', borderColor: '#12172B', color: '#ffffff' }
          : { background: '#ffffff', borderColor: '#e2e8f0', color: '#94a3b8' }

        const labelStyle: React.CSSProperties =
          isDone || isActive
            ? { color: '#12172B' }
            : { color: '#94a3b8' }

        const lineStyle: React.CSSProperties = {
          background: isDone ? '#7c3aed' : '#e2e8f0',
        }

        return (
          <div key={step.label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors duration-300 text-xs font-bold"
                style={circleStyle}
              >
                {isDone ? (
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden />
                ) : (
                  stepNum
                )}
              </div>
              <span
                className="text-[10px] font-medium whitespace-nowrap mt-1 transition-colors duration-300"
                style={labelStyle}
              >
                {step.label}
              </span>
            </div>
            {!isLast && (
              <div
                className="flex-1 h-px mx-2 mb-[18px] transition-colors duration-300"
                style={lineStyle}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
