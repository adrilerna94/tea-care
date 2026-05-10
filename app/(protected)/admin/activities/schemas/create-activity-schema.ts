import { z } from 'zod'

export const activitySchema = z.object({
  categoryId: z.number().int().gt(0, { message: 'La categoría es obligatoria' }),
  title: z
    .string()
    .min(1, { message: 'El título de la actividad es obligatorio' })
    .max(50, { message: 'El título no puede superar 50 caracteres' }),
  objective: z.string().nullish(),
  fullDescription: z.string().nullish(),
  steps: z.string().nullish(),
  materials: z.string().nullish(),
  estimatedMinutes: z
    .number()
    .int()
    .gt(0, { message: 'La duración estimada debe ser un número positivo' })
    .nullish(),
})

export type ActivityFormValues = z.infer<typeof activitySchema>
