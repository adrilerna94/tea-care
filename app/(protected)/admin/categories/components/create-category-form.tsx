'use client'

import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/use-form'
import {
  formErrorClass as errorClass,
  formFieldControlClass as inputClass,
  formLabelClass as labelClass,
} from '@/components/ui/form-field-classes'
import {
  createCategoryFormSchema,
  type CreateCategoryFormValues,
} from '../schemas/create-category-schema'

export const emptyCategoryFormValues: CreateCategoryFormValues = {
  name: '',
  urlImage: '',
}

export type CreateCategoryFormProps = {
  id?: string
  onSuccess?: () => void
  onCancel?: () => void
  mode?: 'create' | 'edit'
  initialValues?: CreateCategoryFormValues
  onSubmitCategory: (values: CreateCategoryFormValues) => void
}

type FormBodyProps = {
  formId: string
  defaultValues: CreateCategoryFormValues
  mode: 'create' | 'edit'
  onSuccess?: () => void
  onCancel?: () => void
  onSubmitCategory: (values: CreateCategoryFormValues) => void
}

function CategoryAdminFormBody({
  formId,
  defaultValues,
  mode,
  onSuccess,
  onCancel,
  onSubmitCategory,
}: FormBodyProps) {
  const { register, handleSubmit, errors, isSubmitting, reset } = useAppForm(
    createCategoryFormSchema,
    defaultValues,
  )

  const isEdit = mode === 'edit'

  const onSubmit = handleSubmit(async (data) => {
    onSubmitCategory({
      name: data.name.trim(),
      urlImage: data.urlImage?.trim() ?? '',
    })

    reset(mode === 'create' ? emptyCategoryFormValues : defaultValues)
    onSuccess?.()
  })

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
            Nombre
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
            placeholder="Ej. Comunicación"
            {...register('name')}
          />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor={`${formId}-urlImage`} className={labelClass}>
            URL imagen
          </label>
          <input
            id={`${formId}-urlImage`}
            type="text"
            className={inputClass}
            placeholder="/pictures/calle.webp"
            {...register('urlImage')}
          />
          {errors.urlImage && <p className={errorClass}>{errors.urlImage.message}</p>}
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
              : 'Crear categoría'}
        </Button>
      </div>
    </form>
  )
}

export default function CreateCategoryForm({
  id = 'create-category-form',
  onSuccess,
  onCancel,
  mode = 'create',
  initialValues,
  onSubmitCategory,
}: CreateCategoryFormProps) {
  const defaults = initialValues ?? emptyCategoryFormValues

  return (
    <CategoryAdminFormBody
      formId={id}
      defaultValues={mode === 'create' ? emptyCategoryFormValues : defaults}
      mode={mode}
      onSuccess={onSuccess}
      onCancel={onCancel}
      onSubmitCategory={onSubmitCategory}
    />
  )
}
