'use client'

import { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import type { ZodType } from 'zod'
import { useAppForm } from '@/hooks/use-form'
import { Button } from '@/components/ui/button'
import {
  formErrorClass as errorClass,
  formFieldControlClass as inputClass,
  formLabelClass as labelClass,
} from '@/components/ui/form-field-classes'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'
import {
  createUserFormSchema,
  type CreateUserFormValues,
} from '../schemas/create-user-schema'
import { checkCreateUserEmailAvailable, createUser, updateUser } from '../actions'
import { ToggleSwitch } from '@/components/ui/toggle-switch'

const EMAIL_SYNTAX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const EMAIL_CHECK_DEBOUNCE_MS = 400

export const emptyUserFormValues: CreateUserFormValues = {
  email: '',
  userName: '',
  password: '',
  isActive: true,
  role: 'caregiver',
  firstName: '',
  lastName: '',
  phone: '',
  address: '',
  postalCode: '',
  city: '',
  municipality: '',
  province: '',
}

export type CreateUserFormProps = {
  id?: string
  onSuccess?: () => void
  onCancel?: () => void
  /** Por defecto alta; en edición pasar `initialValues` y `editingUserId`. */
  mode?: 'create' | 'edit'
  editingUserId?: string
  initialValues?: CreateUserFormValues
}

type FormBodyProps = {
  formId: string
  schema: ZodType<CreateUserFormValues>
  defaultValues: CreateUserFormValues
  mode: 'create' | 'edit'
  editingUserId?: string
  onSuccess?: () => void
  onCancel?: () => void
}

function UserAdminFormBody({
  formId,
  schema,
  defaultValues,
  mode,
  editingUserId,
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
    setError,
    reset,
    watch,
    setValue,
  } = useAppForm(schema, defaultValues)

  const roleValue = watch('role')
  const isActiveValue = watch('isActive')
  const [showCurrentPwd, setShowCurrentPwd] = useState(false)
  const [showNewPwd, setShowNewPwd] = useState(false)

  const emailValue = watch('email')
  const [emailTakenMessage, setEmailTakenMessage] = useState<string | null>(null)
  const emailCheckSeq = useRef(0)

  useEffect(() => {
    const v = (emailValue ?? '').trim()
    if (!v || !EMAIL_SYNTAX.test(v)) {
      setEmailTakenMessage(null)
      return
    }

    const seq = ++emailCheckSeq.current
    const timer = window.setTimeout(() => {
      void checkCreateUserEmailAvailable(
        v,
        mode === 'edit' ? editingUserId : undefined,
      ).then((r) => {
        if (emailCheckSeq.current !== seq) return
        setEmailTakenMessage(r.available ? null : r.message)
      })
    }, EMAIL_CHECK_DEBOUNCE_MS)

    return () => window.clearTimeout(timer)
  }, [emailValue, mode, editingUserId])

  const emailField = register('email')

  const onSubmit = handleSubmit(async (data) => {
    if (mode === 'create' && !data.password) {
      setError('password', { message: 'La contraseña es obligatoria' })
      return
    }

    if (emailTakenMessage) {
      setError('email', { message: emailTakenMessage })
      return
    }

    const emailFree = await checkCreateUserEmailAvailable(
      data.email,
      mode === 'edit' ? editingUserId : undefined,
    )
    if (!emailFree.available) {
      setError('email', { message: emailFree.message })
      setEmailTakenMessage(emailFree.message)
      return
    }

    if (mode === 'create') {
      const result = await createUser(data as CreateUserFormValues)
      if (!result.success) {
        if (result.fieldErrors?.length) {
          setFieldErrors(result.fieldErrors)
        } else {
          setGlobalError(result.globalError ?? 'No se pudo crear el usuario')
        }
        return
      }
    } else {
      if (!editingUserId) {
        setGlobalError('Falta el identificador del usuario')
        return
      }
      const result = await updateUser(editingUserId, data as CreateUserFormValues)
      if (!result.success) {
        if (result.fieldErrors?.length) {
          setFieldErrors(result.fieldErrors)
        } else {
          setGlobalError(result.globalError ?? 'No se pudo guardar el usuario')
        }
        return
      }
    }

    setEmailTakenMessage(null)
    reset(mode === 'create' ? emptyUserFormValues : defaultValues)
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

      {isEdit && (
        <ToggleSwitch
          id={`${formId}-isActive`}
          label={(isActiveValue ?? true) ? 'Usuario activo' : 'Usuario inactivo'}
          checked={isActiveValue ?? true}
          onChange={(val) => setValue('isActive', val, { shouldDirty: true })}
        />
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-firstName`} className={labelClass}>
            Nombre
          </label>
          <input
            id={`${formId}-firstName`}
            type="text"
            autoComplete="given-name"
            className={inputClass}
            aria-invalid={Boolean(errors.firstName)}
            {...register('firstName')}
          />
          {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
        </div>
        <div>
          <label htmlFor={`${formId}-lastName`} className={labelClass}>
            Apellidos
          </label>
          <input
            id={`${formId}-lastName`}
            type="text"
            autoComplete="family-name"
            className={inputClass}
            aria-invalid={Boolean(errors.lastName)}
            {...register('lastName')}
          />
          {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-email`} className={labelClass}>
            Correo electrónico
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={Boolean(errors.email || emailTakenMessage)}
            {...emailField}
            onBlur={emailField.onBlur}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
          {!errors.email && emailTakenMessage && (
            <p className={errorClass}>{emailTakenMessage}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${formId}-userName`} className={labelClass}>
            Nombre de usuario
          </label>
          <input
            id={`${formId}-userName`}
            type="text"
            autoComplete="username"
            className={inputClass}
            aria-invalid={Boolean(errors.userName)}
            {...register('userName')}
          />
          {errors.userName && <p className={errorClass}>{errors.userName.message}</p>}
        </div>
        {isEdit && (
          <div>
            <label htmlFor={`${formId}-currentPassword`} className={labelClass}>
              Contraseña actual
            </label>
            <div className="relative">
              <input
                id={`${formId}-currentPassword`}
                type={showCurrentPwd ? 'text' : 'password'}
                defaultValue="••••••••"
                readOnly
                className={inputClass}
                aria-label="Contraseña actual (solo lectura)"
              />
              <button
                type="button"
                tabIndex={-1}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500"
                onClick={() => setShowCurrentPwd((v) => !v)}
                aria-label={showCurrentPwd ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              ></button>
            </div>
          </div>
        )}
        <div>
          <label htmlFor={`${formId}-password`} className={labelClass}>
            {isEdit ? 'Nueva contraseña' : 'Contraseña'}
          </label>
          <div className="relative">
            <input
              id={`${formId}-password`}
              type={showNewPwd ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder={isEdit ? 'Mínimo 8 caracteres' : undefined}
              className={inputClass}
              aria-invalid={Boolean(errors.password)}
              {...register('password')}
            />
            <button
              type="button"
              tabIndex={-1}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500"
              onClick={() => setShowNewPwd((v) => !v)}
              aria-label={showNewPwd ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            >
              {showNewPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className={errorClass}>{errors.password.message}</p>}
        </div>

        <div>
          <label htmlFor={`${formId}-role`} className={labelClass}>
            Rol
          </label>
          <FormSelect
            value={roleValue}
            disabled={isSubmitting}
            onValueChange={(v) =>
              setValue('role', v as CreateUserFormValues['role'], {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
              })
            }
          >
            <FormSelectTrigger id={`${formId}-role`} aria-invalid={Boolean(errors.role)}>
              <FormSelectValue />
            </FormSelectTrigger>
            <FormSelectContent>
              <FormSelectItem value="admin">Administrador</FormSelectItem>
              <FormSelectItem value="therapist">Terapeuta</FormSelectItem>
              <FormSelectItem value="caregiver">Cuidador</FormSelectItem>
            </FormSelectContent>
          </FormSelect>
          {errors.role && <p className={errorClass}>{errors.role.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-phone`} className={labelClass}>
            Teléfono
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="Opcional, formato +34…"
            className={inputClass}
            {...register('phone')}
          />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-address`} className={labelClass}>
            Dirección
          </label>
          <input
            id={`${formId}-address`}
            type="text"
            autoComplete="street-address"
            placeholder="Opcional"
            className={inputClass}
            {...register('address')}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-postalCode`} className={labelClass}>
            Código postal
          </label>
          <input
            id={`${formId}-postalCode`}
            type="text"
            autoComplete="postal-code"
            placeholder="Opcional"
            className={inputClass}
            {...register('postalCode')}
          />
        </div>
        <div>
          <label htmlFor={`${formId}-city`} className={labelClass}>
            Ciudad
          </label>
          <input
            id={`${formId}-city`}
            type="text"
            autoComplete="address-level2"
            placeholder="Opcional"
            className={inputClass}
            {...register('city')}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-municipality`} className={labelClass}>
            Municipio
          </label>
          <input
            id={`${formId}-municipality`}
            type="text"
            placeholder="Opcional"
            className={inputClass}
            {...register('municipality')}
          />
        </div>
        <div>
          <label htmlFor={`${formId}-province`} className={labelClass}>
            Provincia
          </label>
          <input
            id={`${formId}-province`}
            type="text"
            autoComplete="address-level1"
            placeholder="Opcional"
            className={inputClass}
            {...register('province')}
          />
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
              : 'Crear usuario'}
        </Button>
      </div>
    </form>
  )
}

export default function CreateUserForm({
  id = 'create-user-form',
  onSuccess,
  onCancel,
  mode = 'create',
  editingUserId,
  initialValues,
}: CreateUserFormProps) {
  if (mode === 'edit') {
    const defaults = initialValues ?? emptyUserFormValues
    return (
      <UserAdminFormBody
        formId={id}
        schema={createUserFormSchema}
        defaultValues={defaults}
        mode="edit"
        editingUserId={editingUserId}
        onSuccess={onSuccess}
        onCancel={onCancel}
      />
    )
  }

  return (
    <UserAdminFormBody
      formId={id}
      schema={createUserFormSchema}
      defaultValues={emptyUserFormValues}
      mode="create"
      onSuccess={onSuccess}
      onCancel={onCancel}
    />
  )
}
