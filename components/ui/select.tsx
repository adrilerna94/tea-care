'use client'

import * as React from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/components/ui/button'
import { formFieldControlClass } from '@/components/ui/form-field-classes'

const FormSelect = SelectPrimitive.Root

const FormSelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
    'aria-invalid'?: boolean
  }
>(({ className, children, 'aria-invalid': ariaInvalid, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    aria-invalid={ariaInvalid}
    className={cn(
      formFieldControlClass,
      'relative flex max-w-full items-center text-left',
      'data-[placeholder]:text-slate-400',
      ariaInvalid && 'ring-2 ring-red-500 ring-offset-0',
      className,
    )}
    {...props}
  >
    <span className="min-w-0 flex-1 truncate pr-8">{children}</span>
    <SelectPrimitive.Icon asChild>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 shrink-0 text-slate-500"
        strokeWidth={2}
        aria-hidden
      />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
))
FormSelectTrigger.displayName = 'FormSelectTrigger'

const FormSelectValue = SelectPrimitive.Value

const FormSelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = 'popper', ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      position={position}
      side="bottom"
      align="start"
      sideOffset={6}
      alignOffset={0}
      collisionPadding={8}
      className={cn(
        'z-[110] max-h-[min(280px,var(--radix-select-content-available-height))] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md outline-none',
        'min-w-[var(--radix-select-trigger-width)] w-[var(--radix-select-trigger-width)] max-w-[var(--radix-select-trigger-width)]',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.Viewport className="p-1">{children}</SelectPrimitive.Viewport>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
))
FormSelectContent.displayName = 'FormSelectContent'

const FormSelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex cursor-default select-none items-center rounded-lg py-2.5 pl-3 pr-9 text-sm text-slate-700 outline-none',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-40',
      'data-[highlighted]:bg-slate-100 data-[highlighted]:text-slate-900',
      'data-[state=checked]:bg-slate-50 data-[state=checked]:font-semibold',
      className,
    )}
    {...props}
  >
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    <span className="absolute right-2 flex h-4 w-4 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-3.5 w-3.5 text-slate-600" strokeWidth={2.5} aria-hidden />
      </SelectPrimitive.ItemIndicator>
    </span>
  </SelectPrimitive.Item>
))
FormSelectItem.displayName = 'FormSelectItem'

export {
  FormSelect,
  FormSelectTrigger,
  FormSelectValue,
  FormSelectContent,
  FormSelectItem,
}
