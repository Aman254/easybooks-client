'use client'

import { useState, type ComponentProps, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type FormFieldProps = ComponentProps<'input'> & {
  id: string
  label: string
  error?: string
  hint?: string
  labelAction?: ReactNode
}

export function FormField({ id, label, error, hint, labelAction, className, ...inputProps }: FormFieldProps) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = error ? errorId : hint ? hintId : undefined

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-sm font-bold">
          {label}
        </label>
        {labelAction}
      </div>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'h-10 w-full min-w-0 rounded-xl border border-input bg-card px-3 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 disabled:opacity-50',
          className,
        )}
        {...inputProps}
      />
      {error ? (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function PasswordField({ id, ...fieldProps }: Omit<FormFieldProps, 'type' | 'labelAction'>) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <FormField
      {...fieldProps}
      id={id}
      type={isVisible ? 'text' : 'password'}
      labelAction={
        <button
          type="button"
          aria-controls={id}
          onClick={() => setIsVisible((visible) => !visible)}
          className="rounded-sm text-sm font-medium text-muted-foreground underline-offset-4 transition-colors outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          {isVisible ? 'Hide' : 'Show'}
          <span className="sr-only"> password</span>
        </button>
      }
    />
  )
}
