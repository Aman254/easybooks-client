import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-ink bg-primary text-primary-foreground shadow-[2px_2px_0_0_var(--ink)] hover:bg-primary/90 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none',
  secondary:
    'border-ink bg-card text-foreground shadow-[2px_2px_0_0_var(--ink)] hover:bg-accent active:translate-x-0.5 active:translate-y-0.5 active:shadow-none',
  ghost: 'border-transparent text-foreground hover:bg-accent',
}

export function buttonStyles({
  variant = 'primary',
  className,
}: {
  variant?: ButtonVariant
  className?: string
} = {}) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold whitespace-nowrap transition-[background-color,transform,box-shadow] outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
    variantClasses[variant],
    className,
  )
}

export function Button({
  variant = 'primary',
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'> & { variant?: ButtonVariant }) {
  return <button type={type} className={buttonStyles({ variant, className })} {...props} />
}
