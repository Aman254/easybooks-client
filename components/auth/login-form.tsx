'use client'

import { useId, useState, type FormEvent } from 'react'
import { FormField, PasswordField } from '@/components/auth/form-field'
import { Button } from '@/components/site/button'
import { accountsUnavailableMessage } from '@/lib/site'
import { isValidEmail } from '@/lib/validation'

type LoginErrors = Partial<Record<'email' | 'password', string>>

export function LoginForm() {
  const formId = useId()
  const [errors, setErrors] = useState<LoginErrors>({})
  const [notice, setNotice] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    const nextErrors: LoginErrors = {}
    if (!email) {
      nextErrors.email = 'Enter your email address.'
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter an email address like name@example.com.'
    }
    if (!password) {
      nextErrors.password = 'Enter your password.'
    }

    setErrors(nextErrors)
    setNotice(Object.keys(nextErrors).length === 0 ? accountsUnavailableMessage : null)

    const firstInvalidField = Object.keys(nextErrors)[0]
    if (firstInvalidField) {
      const field = event.currentTarget.elements.namedItem(firstInvalidField)
      if (field instanceof HTMLInputElement) field.focus()
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FormField
        id={`${formId}-email`}
        name="email"
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        inputMode="email"
        spellCheck={false}
        error={errors.email}
      />
      <PasswordField
        id={`${formId}-password`}
        name="password"
        label="Password"
        autoComplete="current-password"
        error={errors.password}
      />

      <Button type="submit" className="mt-1 h-10 w-full text-sm">
        Sign in
      </Button>

      <div role="status" aria-live="polite">
        {notice ? <p className="text-sm leading-relaxed text-muted-foreground">{notice}</p> : null}
      </div>
    </form>
  )
}
