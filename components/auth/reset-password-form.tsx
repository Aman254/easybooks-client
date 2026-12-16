'use client'

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from 'react'

import axios from 'axios'
import { z } from 'zod'

import { PasswordField } from '@/components/auth/form-field'
import { Button } from '@/components/site/button'

import {
  resetPasswordSchema,
  type ResetPasswordErrors,
} from '@/features/auth/auth.schema'

import { resetPassword } from '@/lib/api/auth.api'

interface ResetPasswordFormProps {
  email: string
  passwordResetToken: string
  expiresAt: number
  onSuccess: () => void
  onRestart: () => void
}

export function ResetPasswordForm({
  email,
  passwordResetToken,
  expiresAt,
  onSuccess,
  onRestart,
}: ResetPasswordFormProps) {
  const formId = useId()

  const [errors, setErrors] =
    useState<ResetPasswordErrors>({})

  const [apiError, setApiError] =
    useState<string | null>(null)

  const [isSubmitting, setIsSubmitting] =
    useState(false)

  const [isExpired, setIsExpired] = useState(
    () => Date.now() >= expiresAt,
  )

  const submittingRef = useRef(false)

  useEffect(() => {
    const timeout = window.setTimeout(
      () => setIsExpired(true),
      Math.max(0, expiresAt - Date.now()),
    )

    return () => window.clearTimeout(timeout)
  }, [expiresAt])

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    if (submittingRef.current) return

    setApiError(null)

    if (Date.now() >= expiresAt) {
      setIsExpired(true)
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)

    const result = resetPasswordSchema.safeParse({
      newPassword: formData.get('newPassword'),
      confirmPassword: formData.get('confirmPassword'),
    })

    if (!result.success) {
      const { fieldErrors } =
        z.flattenError(result.error)

      const nextErrors: ResetPasswordErrors = {
        newPassword: fieldErrors.newPassword?.[0],
        confirmPassword:
          fieldErrors.confirmPassword?.[0],
      }

      setErrors(nextErrors)

      const firstInvalidField =
        Object.keys(fieldErrors)[0]

      if (firstInvalidField) {
        const field = form.elements.namedItem(
          firstInvalidField,
        )

        if (field instanceof HTMLInputElement) {
          field.focus()
        }
      }

      return
    }

    setErrors({})
    setIsSubmitting(true)
    submittingRef.current = true

    try {
      await resetPassword({
        email,
        passwordResetToken,
        newPassword: result.data.newPassword,
      })

      form.reset()

      onSuccess()
    } catch (error) {
      if (
        axios.isAxiosError<{ message?: string }>(
          error,
        )
      ) {
        setApiError(
          error.response?.data?.message ||
            'Unable to reset your password. Please try again.',
        )
      } else {
        setApiError(
          'Something went wrong. Please try again.',
        )
      }
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  if (isExpired && !isSubmitting) {
    return (
      <div className="flex flex-col gap-4">
        <p
          role="alert"
          className="text-sm text-destructive"
        >
          Your password reset session has expired.
          Please request a new verification code.
        </p>

        <Button
          type="button"
          onClick={onRestart}
          className="h-10 w-full text-sm"
        >
          Start again
        </Button>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      <fieldset
        disabled={isSubmitting}
        className="flex min-w-0 flex-col gap-4"
      >
        <PasswordField
          id={`${formId}-password`}
          name="newPassword"
          label="New password"
          autoComplete="new-password"
          hint="Use between 15 and 64 characters."
          error={errors.newPassword}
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
          disabled={isSubmitting}
          className="mt-1 h-10 w-full text-sm"
        >
          {isSubmitting
            ? 'Resetting password...'
            : 'Reset password'}
        </Button>
      </fieldset>

      {apiError && (
        <p
          role="alert"
          className="text-sm leading-relaxed text-destructive"
        >
          {apiError}
        </p>
      )}

      <button
        type="button"
        disabled={isSubmitting}
        onClick={onRestart}
        className="text-center text-xs font-semibold text-muted-foreground hover:text-foreground disabled:opacity-50"
      >
        Start password recovery again
      </button>
    </form>
  )
}