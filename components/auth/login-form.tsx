'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'
import { z } from 'zod'

import { FormField, PasswordField } from '@/components/auth/form-field'
import { Button } from '@/components/site/button'

import { loginUser } from '@/lib/api/auth.api'
import { tokenManager } from '@/lib/auth/token-manager'

import { useAppDispatch } from '@/store/hooks'
import { setAuthenticatedUser } from '@/store/features/auth/auth.slice'

import {
  type LoginErrors,
  loginSchema,
} from '@/lib/validations/auth.schema'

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
      const response = await loginUser({
        email: result.data.email,
        password: result.data.password,
      })

      tokenManager.setAccessToken(
        response.accessToken,
        response.expiresIn
      )

      dispatch(setAuthenticatedUser(response.user))

      form.reset()
      setErrors({})
      setApiError(null)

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

        <div className="flex flex-col gap-2">
          <PasswordField
            id={`${formId}-password`}
            name="password"
            label="Password"
            autoComplete="current-password"
            error={errors.password}
          />

          <div className="flex justify-end">
            {isSubmitting ? (
              <span className="text-xs font-medium text-muted-foreground">
                Forgot password?
              </span>
            ) : (
              <Link
                href="/reset-password"
                className="text-xs font-medium text-primary underline-offset-4 transition-colors hover:underline"
              >
                Forgot password?
              </Link>
            )}
          </div>
        </div>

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