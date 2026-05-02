'use client'

import type { ZodType } from 'zod'
import { useAppForm } from '@/hooks/use-form'
import { Button } from '@/components/ui/button'
import {
  formErrorClass as errorClass,
  formFieldControlClass as inputClass,
  formLabelClass as labelClass,
} from '@/components/ui/form-field-classes'
import {
  createRoleFormSchema,
  type CreateRoleFormValues,
} from '../schemas/create-role-schema'
import { createRole, updateRole } from '../actions'

export const emptyRoleFormValues: CreateRoleFormValues = {
  name: '',
  description: '',
}

export type CreateRoleFormProps = {
  id?: string
  onSuccess?: () => void
  onCancel?: () => void
  mode?: 'create' | 'edit'
  editingRoleId?: string
  initialValues?: CreateRoleFormValues
}

type FormBodyProps = {
  formId: string
  schema: ZodType<CreateRoleFormValues>
  defaultValues: CreateRoleFormValues
  mode: 'create' | 'edit'
  editingRoleId?: string
  onSuccess?: () => void
  onCancel?: () => void
}

function RoleAdminFormBody({
  formId,
  schema,
  defaultValues,
  mode,
  editingRoleId,
  onSuccess,
  onCancel,
}: FormBodyProps) {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    setFieldErrors,
    setGlobalError,
    reset,
  } = useAppForm(schema, defaultValues)

  const onSubmit = handleSubmit(async (data) => {
    if (mode === 'create') {
      const result = await createRole(data as CreateRoleFormValues)
      if (!result.success) {
        if (result.fieldErrors?.length) {
          setFieldErrors(result.fieldErrors)
        } else {
          setGlobalError(result.globalError ?? 'No se pudo crear el rol')
        }
        return
      }
    } else {
      if (!editingRoleId) {
        setGlobalError('Falta el identificador del rol')
        return
      }
      const result = await updateRole(editingRoleId, data as CreateRoleFormValues)
      if (!result.success) {
        if (result.fieldErrors?.length) {
          setFieldErrors(result.fieldErrors)
        } else {
          setGlobalError(result.globalError ?? 'No se pudo guardar el rol')
        }
        return
      }
    }

    reset(mode === 'create' ? emptyRoleFormValues : defaultValues)
    onSuccess?.()
  })

  const isEdit = mode === 'edit'

  return (
    <form id={formId} className="space-y-6" onSubmit={onSubmit} noValidate>
      {errors.root && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errors.root.message}
        </div>
      )}

      <div className="grid gap-4">
        <div>
          <label htmlFor={`${formId}-name`} className={labelClass}>
            Nombre del rol
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            autoComplete="off"
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
            {...register('name')}
          />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor={`${formId}-description`} className={labelClass}>
            Descripción
          </label>
          <textarea
            id={`${formId}-description`}
            rows={10}
            className={inputClass}
            aria-invalid={Boolean(errors.description)}
            {...register('description')}
          />
          {errors.description && (
            <p className={errorClass}>{errors.description.message}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="ghost"
          className="w-full sm:w-auto"
          onClick={onCancel}
        >
          Cancelar
        </Button>
        <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
          {isSubmitting
            ? isEdit
              ? 'Guardando…'
              : 'Creando…'
            : isEdit
              ? 'Guardar cambios'
              : 'Crear rol'}
        </Button>
      </div>
    </form>
  )
}

export default function CreateRoleForm({
  id = 'create-role-form',
  onSuccess,
  onCancel,
  mode = 'create',
  editingRoleId,
  initialValues,
}: CreateRoleFormProps) {
  if (mode === 'edit') {
    const defaults = initialValues ?? emptyRoleFormValues
    return (
      <RoleAdminFormBody
        formId={id}
        schema={createRoleFormSchema}
        defaultValues={defaults}
        mode="edit"
        editingRoleId={editingRoleId}
        onSuccess={onSuccess}
        onCancel={onCancel}
      />
    )
  }

  return (
    <RoleAdminFormBody
      formId={id}
      schema={createRoleFormSchema}
      defaultValues={emptyRoleFormValues}
      mode="create"
      onSuccess={onSuccess}
      onCancel={onCancel}
    />
  )
}
