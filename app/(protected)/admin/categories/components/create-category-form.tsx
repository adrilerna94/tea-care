'use client'

import { useEffect, useRef, useState } from 'react'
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
import { checkCategoryNameAvailable, createCategory, updateCategory } from '../actions'
import { checkCategoryLength } from '../utils'

export const emptyCategoryFormValues: CreateCategoryFormValues = {
  name: '',
  urlImage: '',
}

const NAME_CHECK_DEBOUNCE_MS = 400

export type CreateCategoryFormProps = {
  id?: string
  onSuccess?: () => void
  onCancel?: () => void
  mode?: 'create' | 'edit'
  initialValues?: CreateCategoryFormValues
  editingCategoryId?: number
}

type FormBodyProps = {
  formId: string
  defaultValues: CreateCategoryFormValues
  mode: 'create' | 'edit'
  onSuccess?: () => void
  onCancel?: () => void
  editingCategoryId?: number
}

function CategoryAdminFormBody({
  formId,
  defaultValues,
  mode,
  onSuccess,
  onCancel,
  editingCategoryId,
}: FormBodyProps) {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    reset,
    setFieldErrors,
    setGlobalError,
    watch,
  } = useAppForm(createCategoryFormSchema, defaultValues)

  const [nameTakenError, setNameTakenError] = useState<string | null>(null)
  const nameCheckSeq = useRef(0)
  const nameValue = watch('name')
  const nameLengthError = checkCategoryLength(nameValue ?? '')

  useEffect(() => {
    setNameTakenError(null)
    const trimmed = (nameValue ?? '').trim()
    if (!trimmed || nameLengthError) return

    const seq = ++nameCheckSeq.current
    const timer = setTimeout(async () => {
      const result = await checkCategoryNameAvailable(trimmed, editingCategoryId)
      if (seq !== nameCheckSeq.current) return
      setNameTakenError(!result.available ? result.message : null)
    }, NAME_CHECK_DEBOUNCE_MS)

    return () => clearTimeout(timer)
  }, [nameValue, editingCategoryId, nameLengthError])

  const isEdit = mode === 'edit'

  const onSubmit = handleSubmit(async (data) => {
    if (nameTakenError) return

    const values: CreateCategoryFormValues = {
      name: data.name.trim(),
      urlImage: data.urlImage?.trim() ?? '',
    }

    const result =
      mode === 'create'
        ? await createCategory(values)
        : await updateCategory(editingCategoryId!, values)

    if (!result.success) {
      if (result.fieldErrors?.length) {
        setFieldErrors(result.fieldErrors)
      } else {
        setGlobalError(result.globalError ?? 'No se pudo guardar la categoría')
      }
      return
    }

    reset(mode === 'create' ? emptyCategoryFormValues : defaultValues)
    onSuccess?.()
  })

  const nameError = errors.name?.message ?? nameLengthError ?? nameTakenError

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
            aria-invalid={Boolean(nameError)}
            placeholder="Ej. Comunicación"
            {...register('name')}
          />
          {nameError && <p className={errorClass}>{nameError}</p>}
        </div>

        <div>
          <label htmlFor={`${formId}-urlImage`} className={labelClass}>
            URL imagen
          </label>
          <input
            id={`${formId}-urlImage`}
            type="text"
            className={inputClass}
            placeholder="/pictos/comunicacion.webp"
            {...register('urlImage')}
          />
          <p className="mt-1 text-xs text-slate-400">
            Solo la ruta relativa: <code>/nombre-bucket/nombre-archivo.webp</code>. Sin
            espacios ni caracteres especiales.
          </p>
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
        <Button
          type="submit"
          className="w-full sm:w-auto"
          disabled={isSubmitting || Boolean(nameLengthError) || Boolean(nameTakenError)}
        >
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
  editingCategoryId,
}: CreateCategoryFormProps) {
  const defaults = initialValues ?? emptyCategoryFormValues

  return (
    <CategoryAdminFormBody
      formId={id}
      defaultValues={mode === 'create' ? emptyCategoryFormValues : defaults}
      mode={mode}
      onSuccess={onSuccess}
      onCancel={onCancel}
      editingCategoryId={editingCategoryId}
    />
  )
}
