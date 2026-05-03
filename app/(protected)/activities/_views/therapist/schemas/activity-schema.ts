import { z } from 'zod'
import { activityCategories } from '../types'

export const activitySchema = z.object({
  title: z.string().trim().min(3, 'El título debe tener al menos 3 caracteres'),
  category: z.enum(activityCategories, {
    error: 'Selecciona una categoría',
  }),
  objective: z.string().trim().min(8, 'Define un objetivo más específico'),
  fullDescription: z.string().trim().min(12, 'Añade una descripción más completa'),
  steps: z.string().trim().min(8, 'Añade al menos un paso'),
  materials: z.string().trim().min(3, 'Indica los materiales necesarios'),
  estimatedMinutes: z.coerce
    .number<number>()
    .int('La duración debe ser un número entero')
    .min(5, 'Mínimo 5 minutos')
    .max(120, 'Máximo 120 minutos'),
  difficulty: z.enum(['Baja', 'Media', 'Alta'], {
    error: 'Selecciona una dificultad',
  }),
  ageRange: z.string().trim().min(4, 'Indica un rango de edad'),
})

export const createActivitySchema = activitySchema
export const updateActivitySchema = activitySchema.extend({
  id: z.string().min(1, 'Actividad no válida'),
})
export const deleteActivitySchema = z.object({
  id: z.string().min(1, 'Actividad no válida'),
})

export type ActivitySchemaValues = z.infer<typeof activitySchema>
