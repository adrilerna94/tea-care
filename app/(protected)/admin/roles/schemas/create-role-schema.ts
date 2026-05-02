import { z } from 'zod'

export const createRoleFormSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre del rol es obligatorio')
    .max(50, 'El nombre del rol no puede superar 50 caracteres'),
  description: z
    .string()
    .min(1, 'La descripción del rol es obligatoria')
    .min(20, 'La descripción debe tener al menos 20 caracteres'),
})

export type CreateRoleFormValues = z.infer<typeof createRoleFormSchema>

export const editRoleFormSchema = createRoleFormSchema

export type EditRoleFormValues = CreateRoleFormValues
