import Link, { type LinkProps } from 'next/link'
import type {
  AnchorHTMLAttributes,
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
} from 'react'

export function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(' ')
}

type Variant = 'primary' | 'ghost' | 'pill'

type ButtonProps<C extends ElementType> = {
  as?: C
  variant?: Variant
} & ComponentPropsWithoutRef<C>

const base =
  'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:opacity-50 disabled:pointer-events-none'
function styles(variant: Variant) {
  if (variant === 'ghost') {
    return 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
  }

  if (variant === 'pill') {
    return 'rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
  }

  return 'bg-slate-900 text-white hover:bg-slate-800'
}

export function Button<C extends ElementType = 'button'>({
  as,
  variant = 'primary',
  className,
  ...props
}: ButtonProps<C>) {
  const Component = as ?? 'button'
  return <Component className={cn(base, styles(variant), className)} {...props} />
}

type ButtonLinkProps = LinkProps & {
  variant?: Variant
  className?: string
  children: ReactNode
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>

export function ButtonLink({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(base, styles(variant), className)} {...props}>
      {children}
    </Link>
  )
}
