import type { ReactNode } from 'react'

export function TherapistDirectoryShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-4 py-5 pb-24 md:px-7 md:py-6">
      {children}
    </div>
  )
}

export default TherapistDirectoryShell
