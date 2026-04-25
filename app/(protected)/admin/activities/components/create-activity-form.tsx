'use client'

import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/use-form'
import {
  formErrorClass as errorClass,
  formFieldControlClass as inputClass,
  formLabelClass as labelClass,
} from '@/components/ui/form-field-classes'
import {
  createActivityFormSchema,
  type CreateActivityFormValues,
} from '../schemas/create-activity-schema'
import { mockCategoryOptions } from '../data'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'

export const emptyActivityFormValues: CreateActivityFormValues = {
  title: '',
  objective: '',
  category: '',
  materials: '',
  steps: '',
  imageUrl: '',
}

type CreateActivityFormProps = {
  id?: string
  mode?: 'create' | 'edit'
  initialValues?: CreateActivityFormValues
  onSuccess?: () => void
  onCancel?: () => void
  onSubmitActivity: (values: CreateActivityFormValues) => void
}

type FormBodyProps = {
  formId: string
  defaultValues: CreateActivityFormValues
  mode: 'create' | 'edit'
  onSuccess?: () => void
  onCancel?: () => void
  onSubmitActivity: (values: CreateActivityFormValues) => void
}

function ActivityAdminFormBody({
  formId,
  defaultValues,
  mode,
  onSuccess,
  onCancel,
  onSubmitActivity,
}: FormBodyProps) {
  const { register, handleSubmit, watch, setValue, errors, isSubmitting, reset } =
    useAppForm(createActivityFormSchema, defaultValues)

  const isEdit = mode === 'edit'

  const onSubmit = handleSubmit(async (data) => {
    onSubmitActivity({
      title: data.title.trim(),
      objective: data.objective?.trim() ?? '',
      category: data.category.trim(),
      materials: data.materials?.trim() ?? '',
      steps: data.steps?.trim() ?? '',
      imageUrl: data.imageUrl?.trim() ?? '',
    })

    reset(mode === 'create' ? emptyActivityFormValues : defaultValues)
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
        {/* Título */}
        <div>
          <label htmlFor={`${formId}-title`} className={labelClass}>
            Título
          </label>
          <input
            id={`${formId}-title`}
            type="text"
            className={inputClass}
            placeholder="Ej. Lavarse las manos"
            aria-invalid={Boolean(errors.title)}
            {...register('title')}
          />
          {errors.title && <p className={errorClass}>{errors.title.message}</p>}
        </div>

        {/* Objetivo */}
        <div>
          <label htmlFor={`${formId}-objective`} className={labelClass}>
            Objetivo
          </label>
          <textarea
            id={`${formId}-objective`}
            className={inputClass}
            placeholder="Objetivo"
            rows={3}
            {...register('objective')}
          />
        </div>

        {/* Categoría */}
        <div>
          <label htmlFor={`${formId}-category`} className={labelClass}>
            Categoría
          </label>

          <FormSelect
            value={watch('category')}
            onValueChange={(value) => {
              setValue('category', value, {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
              })

              const selected = mockCategoryOptions.find((c) => c.value === value)

              if (selected?.imageUrl) {
                setValue('imageUrl', selected.imageUrl, {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
            }}
          >
            <FormSelectTrigger id={`${formId}-category`}>
              <FormSelectValue placeholder="Selecciona categoría" />
            </FormSelectTrigger>

            <FormSelectContent>
              {mockCategoryOptions.map((category) => (
                <FormSelectItem key={category.value} value={category.value}>
                  {category.label}
                </FormSelectItem>
              ))}
            </FormSelectContent>
          </FormSelect>

          {errors.category && <p className={errorClass}>{errors.category.message}</p>}
        </div>

        {/* Material */}
        <div>
          <label htmlFor={`${formId}-materials`} className={labelClass}>
            Material
          </label>
          <textarea
            id={`${formId}-materials`}
            className={inputClass}
            placeholder="Material"
            rows={3}
            {...register('materials')}
          />
        </div>

        {/* Pasos */}
        <div>
          <label htmlFor={`${formId}-steps`} className={labelClass}>
            Pasos
          </label>
          <textarea
            id={`${formId}-steps`}
            className={inputClass}
            placeholder={`1. ...\n2. ...\n3. ...`}
            rows={5}
            {...register('steps')}
          />
        </div>

        {/* Imagen */}
        <div>
          <label htmlFor={`${formId}-imageUrl`} className={labelClass}>
            URL imagen
          </label>
          <input
            id={`${formId}-imageUrl`}
            type="text"
            className={inputClass}
            placeholder="/pictures/higiene personal.webp"
            {...register('imageUrl')}
          />

          {/* Preview */}
          {watch('imageUrl') && (
            <div className="mt-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Preview
              </p>

              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <img
                  src={watch('imageUrl')}
                  alt="Preview"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Botones */}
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
              : 'Crear actividad'}
        </Button>
      </div>
    </form>
  )
}

export default function CreateActivityForm({
  id = 'create-activity-form',
  mode = 'create',
  initialValues,
  onSuccess,
  onCancel,
  onSubmitActivity,
}: CreateActivityFormProps) {
  const defaults = initialValues ?? emptyActivityFormValues

  return (
    <ActivityAdminFormBody
      formId={id}
      defaultValues={mode === 'create' ? emptyActivityFormValues : defaults}
      mode={mode}
      onSuccess={onSuccess}
      onCancel={onCancel}
      onSubmitActivity={onSubmitActivity}
    />
  )
}
