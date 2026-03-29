'use client'

import type { BaseSyntheticEvent } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { ZodType } from 'zod'
import type {
  FieldPath,
  DefaultValues,
  UseFormReturn,
  FieldValues,
  SubmitHandler,
  SubmitErrorHandler,
} from 'react-hook-form'

export type FieldError = {
  field: string
  message: string
}

type AppFormReturn<TValues extends FieldValues> = {
  register: UseFormReturn<TValues>['register']
  handleSubmit: (
    onValid: SubmitHandler<TValues>,
    onInvalid?: SubmitErrorHandler<TValues>,
  ) => (e?: BaseSyntheticEvent) => Promise<void>
  errors: UseFormReturn<TValues>['formState']['errors']
  isSubmitting: boolean
  setError: UseFormReturn<TValues>['setError']
  setFieldErrors: (fieldErrors: FieldError[]) => void
  setGlobalError: (message: string) => void
  getFieldState: UseFormReturn<TValues>['getFieldState']
  watch: UseFormReturn<TValues>['watch']
  setValue: UseFormReturn<TValues>['setValue']
  reset: UseFormReturn<TValues>['reset']
}

/**
 * Reusable form hook with lazy validation strategy:
 * - No validation on initial typing
 * - Validates on blur (first touch)
 * - Once error is visible, validates on change (error disappears immediately when fixed)
 */
export function useAppForm<TValues extends FieldValues>(
  schema: ZodType<TValues>,
  defaultValues?: DefaultValues<TValues>,
): AppFormReturn<TValues> {
  const form = useForm<TValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema as any),
    defaultValues,
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })

  function setFieldErrors(fieldErrors: FieldError[]) {
    for (const { field, message } of fieldErrors) {
      form.setError(field as FieldPath<TValues>, { message })
    }
  }

  function setGlobalError(message: string) {
    form.setError('root', { message })
  }

  function handleSubmit(
    onValid: SubmitHandler<TValues>,
    onInvalid?: SubmitErrorHandler<TValues>,
  ) {
    return form.handleSubmit(onValid, onInvalid)
  }

  return {
    register: form.register,
    handleSubmit,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    setError: form.setError,
    setFieldErrors,
    setGlobalError,
    getFieldState: form.getFieldState,
    watch: form.watch,
    setValue: form.setValue,
    reset: form.reset,
  }
}
