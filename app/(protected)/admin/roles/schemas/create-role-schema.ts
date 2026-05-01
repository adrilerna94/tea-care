import { z } from 'zod'

export const createRoleFormSchema = z.object({
  name: z.string().max(100, 'El nombre no puede superar 100 caracteres'),
  description: z.string(),
})

export type CreateRoleFormValues = z.infer<typeof createRoleFormSchema>

export const editRoleFormSchema = createRoleFormSchema

export type EditRoleFormValues = CreateRoleFormValues
