import { forwardRef, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/components/ui/button'
import { formFieldControlClass } from '@/components/ui/form-field-classes'

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(formFieldControlClass, 'min-h-24 resize-y', className)}
      {...props}
    />
  ),
)
Textarea.displayName = 'Textarea'

export default Textarea
