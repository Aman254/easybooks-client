'use client'

import {
  useId,
  useRef,
  useState,
  type FormEvent,
} from 'react'

import axios from 'axios'

import { FormField } from '@/components/auth/form-field'
import { Button } from '@/components/site/button'

import {
  forgotPasswordSchema,
  type ForgotPasswordErrors,
} from '@/features/auth/auth.schema'

import {
  forgotPassword,
  type ForgotPasswordResponse,
} from '@/lib/api/auth.api'

interface ForgotPasswordFormProps {
  onSuccess: (
    email: string,
    response: ForgotPasswordResponse,
  ) => void
}

export function ForgotPasswordForm({
  onSuccess,
}: ForgotPasswordFormProps) {
  const formId = useId()

  const [errors, setErrors] =
    useState<ForgotPasswordErrors>({})

  const [apiError, setApiError] =
    useState<string | null>(null)

  const [isSubmitting, setIsSubmitting] =
    useState(false)

  const submittingRef = useRef(false)

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    if (submittingRef.current) return

    const form = event.currentTarget
    const formData = new FormData(form)

    setApiError(null)

    const result = forgotPasswordSchema.safeParse({
      email: formData.get('email'),
    })

    if (!result.success) {
      setErrors({
        email: result.error.issues[0]?.message,
      })

      const field = form.elements.namedItem('email')

      if (field instanceof HTMLInputElement) {
        field.focus()
      }

      return
    }

    setErrors({})
    setIsSubmitting(true)
    submittingRef.current = true

    try {
      const response = await forgotPassword({
        email: result.data.email,
      })

      onSuccess(result.data.email, response)
    } catch (error) {
      if (
        axios.isAxiosError<{ message?: string }>(
          error,
        )
      ) {
        setApiError(
          error.response?.data?.message ||
            'Unable to send verification code. Please try again.',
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
        <FormField
          id={`${formId}-email`}
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          error={errors.email}
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 h-10 w-full text-sm"
        >
          {isSubmitting
            ? 'Sending code...'
            : 'Send verification code'}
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
    </form>
  )
}