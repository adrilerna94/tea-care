import { z } from 'zod'

export const createActivityFormSchema = z.object({
  title: z
    .string()
    .min(1, 'El título es obligatorio')
    .max(120, 'El título no puede superar 120 caracteres'),
  objective: z.string().optional(),
  category: z
    .string()
    .min(1, 'La categoría es obligatoria')
    .max(100, 'La categoría no puede superar 100 caracteres'),
  materials: z.string().optional(),
  steps: z.string().optional(),
  imageUrl: z.string().optional(),
})

export type CreateActivityFormValues = z.infer<typeof createActivityFormSchema>
export const editActivityFormSchema = createActivityFormSchema
export type EditActivityFormValues = CreateActivityFormValues
