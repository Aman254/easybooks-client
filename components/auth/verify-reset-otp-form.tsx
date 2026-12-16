'use client'

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from 'react'

import axios from 'axios'

import { FormField } from '@/components/auth/form-field'
import { Button } from '@/components/site/button'

import {
  forgotPassword,
  verifyPasswordResetOtp,
  type ForgotPasswordResponse,
  type VerifyPasswordResetOtpResponse,
} from '@/lib/api/auth.api'

import { passwordResetOtpSchema } from '@/features/auth/auth.schema'

interface VerifyResetOtpFormProps {
  email: string
  expiresAt: number
  resendAvailableAt: number

  onSuccess: (
    response: VerifyPasswordResetOtpResponse,
  ) => void

  onResend: (
    response: ForgotPasswordResponse,
  ) => void

  onBack: () => void
}

type SubmissionStatus =
  | 'idle'
  | 'verifying'
  | 'resending'

export function VerifyResetOtpForm({
  email,
  expiresAt,
  resendAvailableAt,
  onSuccess,
  onResend,
  onBack,
}: VerifyResetOtpFormProps) {
  const formId = useId()

  const [otp, setOtp] = useState('')
  const [now, setNow] = useState(() => Date.now())

  const [error, setError] =
    useState<string | null>(null)

  const [apiError, setApiError] =
    useState<string | null>(null)

  const [notice, setNotice] =
    useState<string | null>(null)

  const [status, setStatus] =
    useState<SubmissionStatus>('idle')

  const submittingRef = useRef(false)

  const isSubmitting = status !== 'idle'

  const expiresIn = Math.max(
    0,
    Math.ceil((expiresAt - now) / 1000),
  )

  const resendIn = Math.max(
    0,
    Math.ceil((resendAvailableAt - now) / 1000),
  )

  const isExpired = expiresIn === 0

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now())
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  function formatTime(seconds: number) {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60

    return `${minutes}:${String(
      remainingSeconds,
    ).padStart(2, '0')}`
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    if (submittingRef.current) return

    setError(null)
    setApiError(null)
    setNotice(null)

    if (Date.now() >= expiresAt) {
      setApiError(
        'Your verification code has expired. Request a new code.',
      )

      return
    }

    const result = passwordResetOtpSchema.safeParse({
      otp,
    })

    if (!result.success) {
      setError(result.error.issues[0]?.message)
      return
    }

    submittingRef.current = true
    setStatus('verifying')

    try {
      const response = await verifyPasswordResetOtp({
        email,
        otp: result.data.otp,
      })

      setOtp('')
      onSuccess(response)
    } catch (error) {
      if (
        axios.isAxiosError<{ message?: string }>(
          error,
        )
      ) {
        setApiError(
          error.response?.data?.message ||
            'Unable to verify the code.',
        )
      } else {
        setApiError(
          'Something went wrong. Please try again.',
        )
      }
    } finally {
      submittingRef.current = false
      setStatus('idle')
    }
  }

  async function handleResend() {
    if (
      submittingRef.current ||
      Date.now() < resendAvailableAt
    ) {
      return
    }

    submittingRef.current = true
    setStatus('resending')

    setError(null)
    setApiError(null)
    setNotice(null)

    try {
      const response = await forgotPassword({
        email,
      })

      setOtp('')
      setNow(Date.now())

      onResend(response)

      setNotice(
        'If your account exists, a new verification code has been sent.',
      )
    } catch (error) {
      if (
        axios.isAxiosError<{ message?: string }>(
          error,
        )
      ) {
        setApiError(
          error.response?.data?.message ||
            'Unable to resend verification code.',
        )
      } else {
        setApiError(
          'Something went wrong. Please try again.',
        )
      }
    } finally {
      submittingRef.current = false
      setStatus('idle')
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      <div className="rounded-xl border border-line bg-muted/40 px-4 py-3">
        <p className="text-xs text-muted-foreground">
          Email address
        </p>

        <p className="mt-1 break-all text-sm font-semibold">
          {email}
        </p>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={onBack}
          className="mt-2 text-xs font-semibold text-primary hover:underline disabled:opacity-50"
        >
          Change email
        </button>
      </div>

      <fieldset
        disabled={isSubmitting || isExpired}
        className="flex min-w-0 flex-col gap-4"
      >
        <div className="flex flex-col gap-2">
          <label
            htmlFor={`${formId}-otp`}
            className="text-sm font-semibold"
          >
            Verification code
          </label>

          <input
            id={`${formId}-otp`}
            name="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={8}
            placeholder="Enter verification code"
            value={otp}
            aria-invalid={Boolean(error)}
            aria-describedby={
              error ? `${formId}-otp-error` : undefined
            }
            onChange={(event) => {
              setOtp(
                event.target.value
                  .replace(/\D/g, '')
                  .slice(0, 8),
              )

              setError(null)
              setApiError(null)
            }}
            className="h-12 w-full rounded-xl border border-line bg-background px-4 text-center text-lg font-semibold tracking-widest outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
          />

          {error && (
            <p
              id={`${formId}-otp-error`}
              className="text-xs text-destructive"
            >
              {error}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={
            isSubmitting ||
            isExpired ||
            otp.length < 6
          }
          className="mt-1 h-10 w-full text-sm"
        >
          {status === 'verifying'
            ? 'Verifying...'
            : 'Verify code'}
        </Button>
      </fieldset>

      <div className="flex items-center justify-between gap-2 text-xs">
        <span
          className={
            isExpired
              ? 'text-destructive'
              : 'text-muted-foreground'
          }
        >
          {isExpired
            ? 'Code expired'
            : `Expires in ${formatTime(expiresIn)}`}
        </span>

        <button
          type="button"
          disabled={isSubmitting || resendIn > 0}
          onClick={handleResend}
          className="font-semibold text-primary hover:underline disabled:cursor-not-allowed disabled:text-muted-foreground disabled:no-underline"
        >
          {status === 'resending'
            ? 'Sending...'
            : resendIn > 0
              ? `Resend in ${formatTime(resendIn)}`
              : 'Resend code'}
        </button>
      </div>

      {notice && (
        <p
          role="status"
          className="text-sm text-muted-foreground"
        >
          {notice}
        </p>
      )}

      {apiError && (
        <p
          role="alert"
          className="text-sm text-destructive"
        >
          {apiError}
        </p>
      )}
    </form>
  )
}