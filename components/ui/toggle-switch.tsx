'use client'

export interface ToggleSwitchProps {
  id?: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

export function ToggleSwitch({
  id,
  label,
  checked,
  onChange,
  disabled,
}: ToggleSwitchProps) {
  const toggle = () => {
    if (!disabled) onChange(!checked)
  }

  return (
    <div className="flex items-center justify-between">
      <span
        className={`text-lg md:text-xl font-bold ${checked ? 'text-slate-900' : 'text-slate-400'}`}
      >
        {label}
      </span>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault()
            toggle()
          }
        }}
        className={`relative inline-flex h-[31px] w-[51px] flex-shrink-0 cursor-pointer rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${checked ? 'bg-slate-900' : 'bg-slate-300'}`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none mt-[2px] inline-block h-[27px] w-[27px] rounded-full bg-white shadow-lg transition-transform duration-300 ${checked ? 'translate-x-[22px]' : 'translate-x-[2px]'}`}
        />
      </button>
    </div>
  )
}
