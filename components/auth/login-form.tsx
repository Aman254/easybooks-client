'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { z } from 'zod'

import { FormField, PasswordField } from '@/components/auth/form-field'
import { Button } from '@/components/site/button'


import { loginUser } from '@/lib/api/auth.api'
import { tokenManager } from '@/lib/auth/token-manager'

import { useAppDispatch } from '@/store/hooks'
import { setAuthenticatedUser } from '@/store/features/auth/auth.slice'
import { LoginErrors, loginSchema } from '@/lib/validations/auth.schema'

export function LoginForm() {
  const formId = useId()
  const router = useRouter()
  const dispatch = useAppDispatch()

  const [errors, setErrors] = useState<LoginErrors>({})
  const [apiError, setApiError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const loginInProgress = useRef(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (loginInProgress.current) return

    const form = event.currentTarget
    const formData = new FormData(form)

    setApiError(null)

    const result = loginSchema.safeParse(
      Object.fromEntries(formData)
    )

    if (!result.success) {
      const { fieldErrors } = z.flattenError(result.error)

      const nextErrors: LoginErrors = {
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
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
    loginInProgress.current = true

    try {
      // Step 1: Authenticate user
      const response = await loginUser({
        email: result.data.email,
        password: result.data.password,
      })

      // Step 2: Store access token in memory
      tokenManager.setAccessToken(
        response.accessToken,
        response.expiresIn
      )

      // Step 3: Store authenticated user in Redux
      dispatch(setAuthenticatedUser(response.user))

      // Step 4: Reset login form
      form.reset()
      setErrors({})
      setApiError(null)

      // Step 5: Redirect to homepage
      router.replace('/')
    } catch (error) {
      if (axios.isAxiosError<{ message?: string }>(error)) {
        setApiError(
          error.response?.data?.message ||
            'Unable to sign in. Please try again.'
        )
      } else {
        setApiError('Something went wrong. Please try again.')
      }
    } finally {
      loginInProgress.current = false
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

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 h-10 w-full text-sm disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Signing in...' : 'Sign in'}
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
  )
}