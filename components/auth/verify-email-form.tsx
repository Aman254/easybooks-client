'use client'

import { useId, useState, type FormEvent } from 'react'

import { Button } from '@/components/site/button'
import { VerificationCodeInput } from '@/components/auth/otp-input'

const OTP_LENGTH = 6

interface VerifyEmailFormProps {
  email: string
}

export function VerifyEmailForm({
  email,
}: VerifyEmailFormProps) {
  const formId = useId()

  const [otp, setOtp] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  function handleOtpChange(value: string) {
    setOtp(value)
    setError(null)
    setNotice(null)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!/^\d{6}$/.test(otp)) {
      setError('Enter a valid 6-digit verification code.')
      return
    }

    setError(null)

    // TODO: Integrate OTP verification and registration.
    setNotice('Email verification is not connected yet.')
  }

  function handleResendOtp() {
    setOtp('')
    setError(null)

    // TODO: Integrate resend OTP API.
    setNotice('Resend code is not connected yet.')
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Registered email */}
      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium text-muted-foreground">
          Verification code sent to
        </p>

        <p className="break-all text-sm font-semibold text-foreground">
          {email}
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        {/* OTP field */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor={`${formId}-otp`}
            className="text-sm font-medium text-foreground"
          >
            Verification code
          </label>

          <VerificationCodeInput
            id={`${formId}-otp`}
            value={otp}
            onChange={handleOtpChange}
            length={OTP_LENGTH}
            error={error ?? undefined}
          />

          {error ? (
            <p
              id={`${formId}-otp-error`}
              role="alert"
              className="text-xs text-red-500"
            >
              {error}
            </p>
          ) : (
            <p className="text-xs leading-relaxed text-muted-foreground">
              Enter the {OTP_LENGTH}-digit code from your email.
            </p>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={otp.length !== OTP_LENGTH}
          className="mt-1 h-10 w-full text-sm"
        >
          Verify email
        </Button>

        {/* Resend OTP */}
        <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-sm">
          <span className="text-muted-foreground">
            Didn&apos;t receive a code?
          </span>

          <button
            type="button"
            onClick={handleResendOtp}
            className="cursor-pointer font-semibold text-primary underline-offset-4 transition-colors hover:underline"
          >
            Resend code
          </button>
        </div>

        {/* Feedback */}
        <div role="status" aria-live="polite">
          {notice && (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {notice}
            </p>
          )}
        </div>
      </form>
    </div>
  )
}