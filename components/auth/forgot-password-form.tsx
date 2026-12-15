'use client'

import { useId, useState, type FormEvent } from 'react'

import { FormField } from '@/components/auth/form-field'
import { Button } from '@/components/site/button'
import { isValidEmail } from '@/lib/validation'

export function ForgotPasswordForm() {
  const formId = useId()

  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()

    setError(null)
    setNotice(null)

    if (!email) {
      setError('Enter your email address.')
      return
    }

    if (!isValidEmail(email)) {
      setError('Enter a valid email address.')
      return
    }

    // TODO: Call forgot password API.
    // TODO: Store email in password recovery state.
    // TODO: Navigate to /forgot-password/verify.

    setNotice('Password recovery is not connected yet.')
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      <FormField
        id={`${formId}-email`}
        name="email"
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        inputMode="email"
        spellCheck={false}
        error={error ?? undefined}
      />

      <Button
        type="submit"
        className="mt-1 h-10 w-full text-sm"
      >
        Send verification code
      </Button>

      <div role="status" aria-live="polite">
        {notice && (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {notice}
          </p>
        )}
      </div>
    </form>
  )
}