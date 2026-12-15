'use client'

import { useId, useState, type FormEvent } from 'react'

import { PasswordField } from '@/components/auth/form-field'
import { Button } from '@/components/site/button'

const MINIMUM_PASSWORD_LENGTH = 15
const MAXIMUM_PASSWORD_LENGTH = 64

type ResetPasswordErrors = Partial<
  Record<'password' | 'confirmPassword', string>
>

export function ResetPasswordForm() {
  const formId = useId()

  const [errors, setErrors] = useState<ResetPasswordErrors>({})
  const [notice, setNotice] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const password = String(formData.get('password') ?? '')
    const confirmPassword = String(
      formData.get('confirmPassword') ?? '',
    )

    const nextErrors: ResetPasswordErrors = {}

    if (password.length < MINIMUM_PASSWORD_LENGTH) {
      nextErrors.password =
        `Use at least ${MINIMUM_PASSWORD_LENGTH} characters.`
    } else if (password.length > MAXIMUM_PASSWORD_LENGTH) {
      nextErrors.password =
        `Use no more than ${MAXIMUM_PASSWORD_LENGTH} characters.`
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Confirm your new password.'
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(nextErrors)
    setNotice(null)

    const firstInvalidField = Object.keys(nextErrors)[0]

    if (firstInvalidField) {
      const field =
        event.currentTarget.elements.namedItem(firstInvalidField)

      if (field instanceof HTMLInputElement) {
        field.focus()
      }

      return
    }

    // TODO: Retrieve password reset token.
    // TODO: Call reset password API.
    // TODO: Clear password recovery state.
    // TODO: Redirect to /login.

    setNotice('Password reset is not connected yet.')
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      <PasswordField
        id={`${formId}-password`}
        name="password"
        label="New password"
        autoComplete="new-password"
        hint={`Use at least ${MINIMUM_PASSWORD_LENGTH} characters.`}
        error={errors.password}
      />

      <PasswordField
        id={`${formId}-confirm-password`}
        name="confirmPassword"
        label="Confirm password"
        autoComplete="new-password"
        error={errors.confirmPassword}
      />

      <Button
        type="submit"
        className="mt-1 h-10 w-full text-sm"
      >
        Reset password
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