'use client'

import { useId, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { z } from 'zod'

import { FormField, PasswordField } from '@/components/auth/form-field'
import { GoogleSignInButton } from '@/components/auth/google-sign-in-button'
import { Button } from '@/components/site/button'

import { useRegistration } from '@/components/providers/registration-provider'

import { useAppDispatch } from '@/store/hooks'
import {
  setRegistrationDetails,
  setRegistrationOtpDetails,
  clearRegistrationDetails,
} from '@/store/features/registration/registration.slice'

import {
  signUpSchema,
  type SignUpErrors,
} from '@/lib/validations/auth.schema'

import { sendRegistrationOtp } from '@/lib/api/auth.api'

export function SignUpForm() {
  const formId = useId()
  const router = useRouter()
  const dispatch = useAppDispatch()

  const { setPassword, clearPassword } = useRegistration()

  const [errors, setErrors] = useState<SignUpErrors>({})
  const [apiError, setApiError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleGoogleSignUp() {
    setApiError('Google sign up is not available yet.')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) return

    const form = event.currentTarget
    const formData = new FormData(form)

    setApiError(null)

    const result = signUpSchema.safeParse(
      Object.fromEntries(formData)
    )

    if (!result.success) {
      const { fieldErrors } = z.flattenError(result.error)

      const nextErrors: SignUpErrors = {
        firstName: fieldErrors.firstName?.[0],
        lastName: fieldErrors.lastName?.[0],
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
        confirmPassword: fieldErrors.confirmPassword?.[0],
      }

      setErrors(nextErrors)

      const firstInvalidField = Object.keys(fieldErrors)[0]

      if (firstInvalidField) {
        const field = form.elements.namedItem(firstInvalidField)

        if (field instanceof HTMLInputElement) {
          field.focus()
        }
      }

      return
    }

    setErrors({})
    setIsSubmitting(true)

    const { firstName, lastName, email, password } = result.data

    dispatch(clearRegistrationDetails())
    clearPassword()

    try {
      const response = await sendRegistrationOtp({ email })

      dispatch(
        setRegistrationDetails({
          firstName,
          lastName,
          email,
        })
      )

      setPassword(password)

      dispatch(
        setRegistrationOtpDetails({
          expiresIn: response.expiresIn,
          resendAfter: response.resendAfter,
          sentAt: Date.now(),
        })
      )

      form.reset()
      setErrors({})
      setApiError(null)

      router.push('/verify-email')
    } catch (error) {
      if (axios.isAxiosError<{ message?: string }>(error)) {
        setApiError(
          error.response?.data?.message ||
          'Unable to send verification code. Please try again.'
        )
      } else {
        setApiError('Something went wrong. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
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

      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <fieldset
          disabled={isSubmitting}
          className="flex min-w-0 flex-col gap-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id={`${formId}-first-name`}
              name="firstName"
              label="First name"
              placeholder="Alex"
              autoComplete="given-name"
              error={errors.firstName}
            />

            <FormField
              id={`${formId}-last-name`}
              name="lastName"
              label="Last name"
              placeholder="Morgan"
              autoComplete="family-name"
              error={errors.lastName}
            />
          </div>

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
            error={errors.password}
          />

          <PasswordField
            id={`${formId}-confirm-password`}
            name="confirmPassword"
            label="Re-enter password"
            autoComplete="new-password"
            error={errors.confirmPassword}
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 h-10 w-full text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? 'Sending verification code...'
              : 'Create account'}
          </Button>
        </fieldset>

        {apiError && (
          <p
            role="alert"
            className="text-sm leading-relaxed text-red-500"
          >
            {apiError}
          </p>
        )}
      </form>
    </div>
  )
}