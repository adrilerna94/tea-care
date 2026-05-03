import { z } from 'zod'

export const registerLogSchema = z.object({
  status: z.enum(['completed', 'with_help', 'not_completed'], {
    message: 'Selecciona un estado',
  }),
  notes: z.string().max(500, 'Máximo 500 caracteres').optional(),
  date: z.string().min(1, 'La fecha es obligatoria'),
})

export type RegisterLogSchema = z.infer<typeof registerLogSchema>

export const carerActivityFiltersSchema = z.object({
  search: z.string().optional(),
  categories: z.array(z.string()).optional(),
  statuses: z.array(z.enum(['completed', 'with_help', 'not_completed'])).optional(),
  therapist: z.string().optional(),
  specialty: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  onlyFavorites: z.boolean().optional(),
})
