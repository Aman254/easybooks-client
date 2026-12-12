'use client'

import { useId, useState, type FormEvent } from 'react'
import { FormField, PasswordField } from '@/components/auth/form-field'
import { GoogleSignInButton } from '@/components/auth/google-sign-in-button'
import { Button } from '@/components/site/button'
import { accountsUnavailableMessage } from '@/lib/site'
import { isValidEmail } from '@/lib/validation'

const minimumPasswordLength = 8

type SignUpErrors = Partial<Record<'name' | 'email' | 'password' | 'confirmPassword', string>>

export function SignUpForm() {
  const formId = useId()
  const [errors, setErrors] = useState<SignUpErrors>({})
  const [notice, setNotice] = useState<string | null>(null)

  function handleGoogleSignUp() {
    setErrors({})
    setNotice(accountsUnavailableMessage)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const confirmPassword = String(formData.get('confirmPassword') ?? '')

    const nextErrors: SignUpErrors = {}
    if (!name) {
      nextErrors.name = 'Enter your name.'
    }
    if (!email) {
      nextErrors.email = 'Enter your email address.'
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter an email address like name@example.com.'
    }
    if (password.length < minimumPasswordLength) {
      nextErrors.password = `Use at least ${minimumPasswordLength} characters.`
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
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
    <div className="flex flex-col gap-5">
      <GoogleSignInButton onClick={handleGoogleSignUp} />

      <div className="flex items-center gap-3 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        <span>or sign up with email</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormField
          id={`${formId}-name`}
          name="name"
          label="Full name"
          placeholder="Alex Morgan"
          autoComplete="name"
          error={errors.name}
        />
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
          autoComplete="new-password"
          hint={`At least ${minimumPasswordLength} characters.`}
          error={errors.password}
        />
        <FormField
          id={`${formId}-confirm-password`}
          name="confirmPassword"
          type="password"
          label="Confirm password"
          autoComplete="new-password"
          error={errors.confirmPassword}
        />

        <Button type="submit" className="mt-1 h-10 w-full text-sm">
          Create account
        </Button>

        <div role="status" aria-live="polite">
          {notice ? <p className="text-sm leading-relaxed text-muted-foreground">{notice}</p> : null}
        </div>
      </form>
    </div>
  )
}
