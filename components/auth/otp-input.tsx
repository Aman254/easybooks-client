'use client'

import { OTPInput, REGEXP_ONLY_DIGITS } from 'input-otp'

interface VerificationCodeInputProps {
  id?: string
  value: string
  onChange: (value: string) => void
  length?: number
  disabled?: boolean
  error?: string
}

export function VerificationCodeInput({
  id,
  value,
  onChange,
  length = 6,
  disabled = false,
  error,
}: VerificationCodeInputProps) {
  return (
    <OTPInput
      id={id}
      value={value}
      onChange={onChange}
      maxLength={length}
      pattern={REGEXP_ONLY_DIGITS}
      inputMode="numeric"
      autoComplete="one-time-code"
      disabled={disabled}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      containerClassName="w-full"
      render={({ slots }) => (
        <div className="flex w-full items-center gap-1.5 sm:gap-2">
          {slots.map((slot, index) => (
            <div
              key={index}
              className={[
                'relative flex h-11 min-w-0 flex-1',
                'items-center justify-center rounded-md border',
                'bg-background text-lg font-semibold',
                'transition-all duration-150 sm:h-12',
                error ? 'border-red-500' : 'border-line',
                slot.isActive
                  ? 'border-primary ring-2 ring-primary/15'
                  : '',
                disabled ? 'opacity-50' : '',
              ].join(' ')}
            >
              {slot.char ?? (
                <span className="text-muted-foreground/40">
                  –
                </span>
              )}

              {slot.hasFakeCaret && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="h-5 w-px animate-pulse bg-primary" />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    />
  )
}