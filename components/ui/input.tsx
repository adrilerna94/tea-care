import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/components/ui/button'
import { formFieldControlClass } from '@/components/ui/form-field-classes'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(formFieldControlClass, className)}
      {...props}
    />
  ),
)
Input.displayName = 'Input'

export default Input
