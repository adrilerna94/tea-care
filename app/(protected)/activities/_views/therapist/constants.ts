import type { ActivityCategory, ActivityDifficulty } from './types'

export const CATEGORY_OPTIONS: ActivityCategory[] = [
  'Comunicación',
  'Autonomía',
  'Regulación emocional',
  'Habilidades sociales',
  'Motricidad',
  'Sensorial',
  'Rutinas',
]

export const DIFFICULTY_OPTIONS: ActivityDifficulty[] = ['Baja', 'Media', 'Alta']

export const CATEGORY_COLORS: Record<ActivityCategory, string> = {
  Comunicación: '#2563eb',
  Autonomía: '#059669',
  'Regulación emocional': '#db2777',
  'Habilidades sociales': '#7c3aed',
  Motricidad: '#ea580c',
  Sensorial: '#0891b2',
  Rutinas: '#475569',
}

export const CATEGORY_BG: Record<ActivityCategory, string> = {
  Comunicación: 'bg-blue-50 text-blue-700 ring-blue-200',
  Autonomía: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'Regulación emocional': 'bg-rose-50 text-rose-700 ring-rose-200',
  'Habilidades sociales': 'bg-violet-50 text-violet-700 ring-violet-200',
  Motricidad: 'bg-orange-50 text-orange-700 ring-orange-200',
  Sensorial: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
  Rutinas: 'bg-slate-100 text-slate-700 ring-slate-200',
}

export const DIFFICULTY_BG: Record<ActivityDifficulty, string> = {
  Baja: 'bg-emerald-50 text-emerald-700',
  Media: 'bg-amber-50 text-amber-700',
  Alta: 'bg-red-50 text-red-700',
}
