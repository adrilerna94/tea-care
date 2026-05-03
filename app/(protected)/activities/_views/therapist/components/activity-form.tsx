'use client'

import type { SubmitHandler } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'
import { formErrorClass, formLabelClass } from '@/components/ui/form-field-classes'
import { CATEGORY_OPTIONS, DIFFICULTY_OPTIONS } from '../constants'
import { useActivityForm } from '../hooks/use-activity-form'
import type { Activity, ActivityFormValues } from '../types'

type ActivityFormProps = {
  activity?: Activity | null
  onSubmit: (values: ActivityFormValues) => void
  onCancel: () => void
  pending?: boolean
}

export function ActivityForm({
  activity,
  onSubmit,
  onCancel,
  pending,
}: ActivityFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useActivityForm(activity)

  const submit: SubmitHandler<ActivityFormValues> = (values) => onSubmit(values)

  return (
    <form className="space-y-5" onSubmit={handleSubmit(submit)} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="activity-title" className={formLabelClass}>
            Título
          </label>
          <Input
            id="activity-title"
            aria-invalid={Boolean(errors.title)}
            {...register('title')}
          />
          {errors.title && <p className={formErrorClass}>{errors.title.message}</p>}
        </div>

        <div>
          <label htmlFor="activity-category" className={formLabelClass}>
            Categoría
          </label>
          <FormSelect
            value={watch('category')}
            onValueChange={(value) =>
              setValue('category', value as ActivityFormValues['category'], {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          >
            <FormSelectTrigger
              id="activity-category"
              aria-invalid={Boolean(errors.category)}
            >
              <FormSelectValue placeholder="Categoría" />
            </FormSelectTrigger>
            <FormSelectContent>
              {CATEGORY_OPTIONS.map((category) => (
                <FormSelectItem key={category} value={category}>
                  {category}
                </FormSelectItem>
              ))}
            </FormSelectContent>
          </FormSelect>
          {errors.category && <p className={formErrorClass}>{errors.category.message}</p>}
        </div>

        <div>
          <label htmlFor="activity-difficulty" className={formLabelClass}>
            Dificultad
          </label>
          <FormSelect
            value={watch('difficulty')}
            onValueChange={(value) =>
              setValue('difficulty', value as ActivityFormValues['difficulty'], {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          >
            <FormSelectTrigger
              id="activity-difficulty"
              aria-invalid={Boolean(errors.difficulty)}
            >
              <FormSelectValue placeholder="Dificultad" />
            </FormSelectTrigger>
            <FormSelectContent>
              {DIFFICULTY_OPTIONS.map((difficulty) => (
                <FormSelectItem key={difficulty} value={difficulty}>
                  {difficulty}
                </FormSelectItem>
              ))}
            </FormSelectContent>
          </FormSelect>
          {errors.difficulty && (
            <p className={formErrorClass}>{errors.difficulty.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="activity-minutes" className={formLabelClass}>
            Duración estimada
          </label>
          <Input
            id="activity-minutes"
            type="number"
            min={5}
            max={120}
            aria-invalid={Boolean(errors.estimatedMinutes)}
            {...register('estimatedMinutes', { valueAsNumber: true })}
          />
          {errors.estimatedMinutes && (
            <p className={formErrorClass}>{errors.estimatedMinutes.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="activity-age" className={formLabelClass}>
            Rango de edad
          </label>
          <Input
            id="activity-age"
            aria-invalid={Boolean(errors.ageRange)}
            {...register('ageRange')}
          />
          {errors.ageRange && <p className={formErrorClass}>{errors.ageRange.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="activity-objective" className={formLabelClass}>
          Objetivo
        </label>
        <Textarea
          id="activity-objective"
          rows={3}
          aria-invalid={Boolean(errors.objective)}
          {...register('objective')}
        />
        {errors.objective && <p className={formErrorClass}>{errors.objective.message}</p>}
      </div>

      <div>
        <label htmlFor="activity-description" className={formLabelClass}>
          Descripción
        </label>
        <Textarea
          id="activity-description"
          rows={4}
          aria-invalid={Boolean(errors.fullDescription)}
          {...register('fullDescription')}
        />
        {errors.fullDescription && (
          <p className={formErrorClass}>{errors.fullDescription.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="activity-steps" className={formLabelClass}>
          Pasos
        </label>
        <Textarea
          id="activity-steps"
          rows={5}
          aria-invalid={Boolean(errors.steps)}
          {...register('steps')}
        />
        {errors.steps && <p className={formErrorClass}>{errors.steps.message}</p>}
      </div>

      <div>
        <label htmlFor="activity-materials" className={formLabelClass}>
          Materiales
        </label>
        <Textarea
          id="activity-materials"
          rows={3}
          aria-invalid={Boolean(errors.materials)}
          {...register('materials')}
        />
        {errors.materials && <p className={formErrorClass}>{errors.materials.message}</p>}
      </div>

      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel} disabled={pending}>
          Cancelar
        </Button>
        <Button type="submit" disabled={pending}>
          {activity ? 'Guardar cambios' : 'Crear actividad'}
        </Button>
      </div>
    </form>
  )
}
