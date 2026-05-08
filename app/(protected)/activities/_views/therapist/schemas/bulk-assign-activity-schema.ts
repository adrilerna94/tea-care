import { z } from 'zod'

const guidSchema = z
  .string({ error: 'Campo obligatorio' })
  .uuid('Debe ser un GUID válido')
  .refine((val) => val !== '00000000-0000-0000-0000-000000000000', {
    message: 'No puede ser un GUID vacío',
  })

export const createUserActivitySchema = z.object({
  userId: guidSchema,
  activityId: guidSchema,
  childId: guidSchema.optional().nullable(),
})

export const bulkUpdateActivitySchema = z.object({
  createdBy: guidSchema,
  assignments: z
    .array(createUserActivitySchema)
    .min(1, 'Debes configurar al menos una asignación')
    .max(9, 'Máximo 9 asignaciones por operación'),
})

export type BulkUpdateActivitySchema = z.infer<typeof bulkUpdateActivitySchema>
