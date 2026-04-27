import { z } from 'zod'

export const createRoleFormSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre del rol es obligatorio')
    .max(100, 'El nombre no puede superar 100 caracteres'),
})

export type CreateRoleFormValues = z.infer<typeof createRoleFormSchema>

export const editRoleFormSchema = createRoleFormSchema

export type EditRoleFormValues = CreateRoleFormValues
