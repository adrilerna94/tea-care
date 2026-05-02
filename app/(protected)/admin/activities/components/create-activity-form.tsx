'use client'

import { useState } from 'react'
import { Trash2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/use-form'
import {
  formErrorClass as errorClass,
  formFieldControlClass as inputClass,
  formLabelClass as labelClass,
} from '@/components/ui/form-field-classes'
import {
  activitySchema,
  type ActivityFormValues,
} from '../schemas/create-activity-schema'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'
import { createActivity, updateActivity } from '../actions'
import type { CategoryResponse } from '@/app/(protected)/admin/categories/data'
import type { ActivityStep, UpdateActivityRequest } from '../types'

export const emptyActivityFormValues: ActivityFormValues = {
  categoryId: 0,
  title: '',
  objective: null,
  fullDescription: null,
  steps: null,
  materials: null,
  estimatedMinutes: null,
}

type CreateActivityFormProps = {
  id?: string
  mode?: 'create' | 'edit'
  initialValues?: ActivityFormValues
  editingActivityId?: string
  categoryOptions: CategoryResponse[]
  onSuccess?: () => void
  onCancel?: () => void
}

type FormBodyProps = {
  formId: string
  defaultValues: ActivityFormValues
  mode: 'create' | 'edit'
  editingActivityId?: string
  categoryOptions: CategoryResponse[]
  onSuccess?: () => void
  onCancel?: () => void
}

function ActivityAdminFormBody({
  formId,
  defaultValues,
  mode,
  editingActivityId,
  categoryOptions,
  onSuccess,
  onCancel,
}: FormBodyProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    errors,
    isSubmitting,
    reset,
    setFieldErrors,
    setGlobalError,
  } = useAppForm(activitySchema, defaultValues)

  const [stepsArr, setStepsArr] = useState<string[]>(() => {
    const raw = defaultValues.steps
    if (!raw?.trim()) return ['']
    const lines = raw.split('\n').filter(Boolean)
    return lines.length > 0 ? lines : ['']
  })

  const isEdit = mode === 'edit'

  const addStep = () => setStepsArr((prev) => [...prev, ''])

  const removeStep = (idx: number) => {
    if (stepsArr.length <= 1) return
    setStepsArr((prev) => prev.filter((_, i) => i !== idx))
  }

  const updateStep = (idx: number, val: string) =>
    setStepsArr((prev) => prev.map((s, i) => (i === idx ? val : s)))

  const onSubmit = handleSubmit(async (data) => {
    const steps: ActivityStep[] = stepsArr
      .map((s) => s.trim())
      .filter(Boolean)
      .map((description, i) => ({ step: i + 1, description }))
    const parsedSteps = steps.length > 0 ? steps : null

    if (isEdit) {
      const body: UpdateActivityRequest = {}
      if (data.categoryId > 0) body.categoryId = data.categoryId
      if (data.title.trim()) body.title = data.title.trim()
      if (data.objective?.trim()) body.objective = data.objective.trim()
      if (data.fullDescription?.trim()) body.fullDescription = data.fullDescription.trim()
      if (parsedSteps !== null) body.steps = parsedSteps
      if (data.materials?.trim()) body.materials = data.materials.trim()
      if (data.estimatedMinutes) body.estimatedMinutes = data.estimatedMinutes

      const result = await updateActivity(editingActivityId!, body)
      if (!result.success) {
        if (result.fieldErrors?.length) setFieldErrors(result.fieldErrors)
        else setGlobalError(result.globalError ?? 'No se pudo guardar la actividad')
        return
      }
    } else {
      const result = await createActivity({
        categoryId: data.categoryId,
        title: data.title.trim(),
        objective: data.objective?.trim() || null,
        fullDescription: data.fullDescription?.trim() || null,
        steps: parsedSteps,
        materials: data.materials?.trim() || null,
        estimatedMinutes: data.estimatedMinutes ?? null,
      })
      if (!result.success) {
        if (result.fieldErrors?.length) setFieldErrors(result.fieldErrors)
        else setGlobalError(result.globalError ?? 'No se pudo crear la actividad')
        return
      }
    }

    reset(isEdit ? defaultValues : emptyActivityFormValues)
    if (!isEdit) setStepsArr([''])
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

        {/* Categoría */}
        <div>
          <label htmlFor={`${formId}-category`} className={labelClass}>
            Categoría
          </label>
          <FormSelect
            value={watch('categoryId') > 0 ? String(watch('categoryId')) : ''}
            onValueChange={(val) =>
              setValue('categoryId', Number(val), {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
              })
            }
          >
            <FormSelectTrigger id={`${formId}-category`}>
              <FormSelectValue placeholder="Selecciona categoría" />
            </FormSelectTrigger>
            <FormSelectContent>
              {categoryOptions.map((cat) => (
                <FormSelectItem key={cat.id} value={String(cat.id)}>
                  {cat.name}
                </FormSelectItem>
              ))}
            </FormSelectContent>
          </FormSelect>
          {errors.categoryId && <p className={errorClass}>{errors.categoryId.message}</p>}
        </div>

        {/* Objetivo */}
        <div>
          <label htmlFor={`${formId}-objective`} className={labelClass}>
            Objetivo
          </label>
          <textarea
            id={`${formId}-objective`}
            className={inputClass}
            placeholder="Objetivo de la actividad"
            rows={3}
            {...register('objective')}
          />
        </div>

        {/* Descripción completa */}
        <div>
          <label htmlFor={`${formId}-fullDescription`} className={labelClass}>
            Descripción completa
          </label>
          <textarea
            id={`${formId}-fullDescription`}
            className={`${inputClass} resize-y`}
            placeholder="Descripción detallada de la actividad"
            rows={8}
            {...register('fullDescription')}
          />
        </div>

        {/* Material */}
        <div>
          <label htmlFor={`${formId}-materials`} className={labelClass}>
            Material
          </label>
          <textarea
            id={`${formId}-materials`}
            className={inputClass}
            placeholder="Material necesario"
            rows={3}
            {...register('materials')}
          />
        </div>

        {/* Pasos */}
        <div>
          <span className={labelClass}>Pasos</span>
          <div className="mt-1 space-y-3">
            {stepsArr.map((step, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor={`${formId}-step-${idx}`}
                    className="mb-1 block text-xs font-medium text-slate-500"
                  >
                    Paso {idx + 1}
                  </label>
                  <textarea
                    id={`${formId}-step-${idx}`}
                    className={inputClass}
                    placeholder={`Descripción del paso ${idx + 1}`}
                    rows={2}
                    value={step}
                    onChange={(e) => updateStep(idx, e.target.value)}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeStep(idx)}
                  disabled={stepsArr.length <= 1}
                  aria-label={`Eliminar paso ${idx + 1}`}
                  className="mt-6 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={addStep}
              className="flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm text-slate-500 transition hover:border-slate-400 hover:text-slate-700"
            >
              <Plus className="h-4 w-4" />
              Añadir paso
            </button>
          </div>
        </div>

        {/* Minutos estimados */}
        <div>
          <label htmlFor={`${formId}-estimatedMinutes`} className={labelClass}>
            Minutos estimados
          </label>
          <input
            id={`${formId}-estimatedMinutes`}
            type="number"
            min={1}
            className={inputClass}
            placeholder="Ej. 30"
            aria-invalid={Boolean(errors.estimatedMinutes)}
            {...register('estimatedMinutes', { valueAsNumber: true })}
          />
          {errors.estimatedMinutes && (
            <p className={errorClass}>{errors.estimatedMinutes.message}</p>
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
  editingActivityId,
  categoryOptions,
  onSuccess,
  onCancel,
}: CreateActivityFormProps) {
  const defaults = initialValues ?? emptyActivityFormValues

  return (
    <ActivityAdminFormBody
      formId={id}
      defaultValues={mode === 'create' ? emptyActivityFormValues : defaults}
      mode={mode}
      editingActivityId={editingActivityId}
      categoryOptions={categoryOptions}
      onSuccess={onSuccess}
      onCancel={onCancel}
    />
  )
}
