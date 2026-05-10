export type Phase = 'idle' | 'inhale' | 'hold' | 'exhale'

export type SosTabsProps = {
  active: string
  onChange: (tab: string) => void
}
