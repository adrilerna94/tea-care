import { z } from 'zod'

export const createCategoryFormSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es obligatorio')
    .max(50, 'El nombre no puede superar 50 caracteres'),
  urlImage: z.string().optional(),
})

export type CreateCategoryFormValues = z.infer<typeof createCategoryFormSchema>

export const editCategoryFormSchema = createCategoryFormSchema

export type EditCategoryFormValues = CreateCategoryFormValues
