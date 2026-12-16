'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import axios from 'axios'

import { Button } from '@/components/site/button'
import { VerificationCodeInput } from '@/components/auth/otp-input'

import { useCountdown } from '@/hooks/use-countdown'
import { formatCountdown } from '@/lib/utils/format-countdown'

import {
  sendRegistrationOtp,
  verifyRegistrationOtp,
  registerUser,
  loginUser,
} from '@/lib/api/auth.api'

import { tokenManager } from '@/lib/auth/token-manager'

import { useRegistration } from '@/components/providers/registration-provider'

import { useAppDispatch, useAppSelector } from '@/store/hooks'

import { setAuthenticatedUser } from '@/store/features/auth/auth.slice'

import {
  selectRegistrationDetails,
  setRegistrationOtpDetails,
} from '@/store/features/registration/registration.slice'

import type { RegistrationOtpDetails } from '@/store/features/registration/registration.types'

const OTP_LENGTH = 6

interface VerifyEmailFormProps {
  email: string
  otpDetails: RegistrationOtpDetails
  onRegistrationSuccess: (isAuthenticated: boolean) => void
}

type RegistrationStage =
  | 'idle'
  | 'verifying'
  | 'registering'
  | 'logging-in'

export default function VerifyEmailForm({
  email,
  otpDetails,
  onRegistrationSuccess,
}: VerifyEmailFormProps) {
  const formId = useId()
  const dispatch = useAppDispatch()

  const details = useAppSelector(selectRegistrationDetails)
  const { password } = useRegistration()

  const [otp, setOtp] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const [isResending, setIsResending] = useState(false)

  const [registrationStage, setRegistrationStage] =
    useState<RegistrationStage>('idle')

  const [registrationToken, setRegistrationToken] =
    useState<string | null>(null)

  const resendInProgress = useRef(false)
  const registrationInProgress = useRef(false)
  const registrationCompleted = useRef(false)

  const otpRemaining = useCountdown(
    otpDetails.sentAt,
    otpDetails.expiresIn
  )

  const resendRemaining = useCountdown(
    otpDetails.sentAt,
    otpDetails.resendAfter
  )

  const isOtpExpired = otpRemaining === 0
  const isSubmitting = registrationStage !== 'idle'
  const isEmailVerified = registrationToken !== null

  function handleOtpChange(value: string) {
    if (
      registrationInProgress.current ||
      resendInProgress.current ||
      registrationCompleted.current ||
      isEmailVerified
    ) {
      return
    }

    setOtp(value)
    setError(null)
    setNotice(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      registrationInProgress.current ||
      resendInProgress.current ||
      registrationCompleted.current
    ) {
      return
    }

    setError(null)
    setNotice(null)

    if (!details || !password) {
      setError('Registration session is missing. Please sign up again.')
      return
    }

    if (!registrationToken) {
      if (isOtpExpired) {
        setError('Verification code has expired.')
        return
      }

      if (!/^\d{6}$/.test(otp)) {
        setError('Enter a valid 6-digit verification code.')
        return
      }
    }

    registrationInProgress.current = true

    try {
      let token = registrationToken

      // Step 1: Verify OTP
      if (!token) {
        setRegistrationStage('verifying')

        const response = await verifyRegistrationOtp({
          email: details.email,
          otp,
        })

        token = response.registrationToken

        setRegistrationToken(token)
        setOtp('')
      }

      // Step 2: Register user
      setRegistrationStage('registering')

      await registerUser({
        firstName: details.firstName,
        lastName: details.lastName || null,
        email: details.email,
        password,
        registrationToken: token,
      })

      // Account has been successfully created.
      // Registration must not be attempted again.
      registrationCompleted.current = true

      // Step 3: Automatically log in
      setRegistrationStage('logging-in')

      let isAuthenticated = false

      try {
        const loginResponse = await loginUser({
          email: details.email,
          password,
        })

        // Store access token in memory
        tokenManager.setAccessToken(
          loginResponse.accessToken,
          loginResponse.expiresIn
        )

        // Store authenticated user in Redux
        dispatch(setAuthenticatedUser(loginResponse.user))

        isAuthenticated = true
      } catch {
        // Registration succeeded, but automatic login failed.
        // Redirect to the normal login page.
        isAuthenticated = false
      }

      // Step 4: Complete registration
      setRegistrationToken(null)
      setOtp('')

      onRegistrationSuccess(isAuthenticated)
    } catch (error) {
      if (axios.isAxiosError<{ message?: string }>(error)) {
        setError(
          error.response?.data?.message ||
            'Unable to complete registration. Please try again.'
        )
      } else {
        setError('Something went wrong. Please try again.')
      }
    } finally {
      registrationInProgress.current = false
      setRegistrationStage('idle')
    }
  }

  async function handleResendOtp() {
    if (
      registrationInProgress.current ||
      resendInProgress.current ||
      registrationCompleted.current ||
      resendRemaining > 0
    ) {
      return
    }

    resendInProgress.current = true

    setIsResending(true)
    setError(null)
    setNotice(null)

    try {
      const response = await sendRegistrationOtp({
        email,
      })

      dispatch(
        setRegistrationOtpDetails({
          expiresIn: response.expiresIn,
          resendAfter: response.resendAfter,
          sentAt: Date.now(),
        })
      )

      setRegistrationToken(null)
      setOtp('')
      setNotice(response.message)
    } catch (error) {
      if (axios.isAxiosError<{ message?: string }>(error)) {
        setError(
          error.response?.data?.message ||
            'Unable to resend verification code.'
        )
      } else {
        setError('Something went wrong. Please try again.')
      }
    } finally {
      resendInProgress.current = false
      setIsResending(false)
    }
  }

  const isSubmitDisabled =
    isSubmitting ||
    isResending ||
    (!isEmailVerified &&
      (!/^\d{6}$/.test(otp) || isOtpExpired))

  const submitButtonLabel =
    registrationStage === 'verifying'
      ? 'Verifying email...'
      : registrationStage === 'registering'
        ? 'Creating account...'
        : registrationStage === 'logging-in'
          ? 'Signing in...'
          : isEmailVerified
            ? 'Retry registration'
            : 'Verify email'

  return (
    <div className="flex flex-col gap-5">
      {/* Registered email */}
      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium text-muted-foreground">
          {isEmailVerified
            ? 'Verified email address'
            : 'Verification code sent to'}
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
        {!isEmailVerified ? (
          <>
            {/* OTP field */}
            <fieldset
              disabled={
                isSubmitting ||
                isResending ||
                isOtpExpired
              }
              className="flex min-w-0 flex-col gap-2"
            >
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

              <p className="text-xs leading-relaxed text-muted-foreground">
                Enter the {OTP_LENGTH}-digit code from your email.
              </p>
            </fieldset>

            {/* OTP expiration timer */}
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">
                Code expires in
              </span>

              <span
                className={`font-semibold tabular-nums ${
                  otpRemaining <= 30
                    ? 'text-red-500'
                    : 'text-foreground'
                }`}
              >
                {formatCountdown(otpRemaining)}
              </span>
            </div>

            {isOtpExpired && (
              <p className="text-xs text-red-500">
                Verification code has expired. Request a new code.
              </p>
            )}
          </>
        ) : (
          /* Email verified state */
          <div className="rounded-lg border border-line p-3">
            <p className="text-sm font-semibold text-foreground">
              {registrationStage === 'logging-in'
                ? 'Account created successfully'
                : 'Email verified successfully'}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              {registrationStage === 'logging-in'
                ? 'Signing in to your EasyBooks account...'
                : isSubmitting
                  ? 'Creating your EasyBooks account...'
                  : 'Retry to complete your account registration.'}
            </p>
          </div>
        )}

        {/* API error */}
        {error && (
          <p
            role="alert"
            className="text-xs leading-relaxed text-red-500"
          >
            {error}
          </p>
        )}

        {/* Verify, register and login */}
        <Button
          type="submit"
          disabled={isSubmitDisabled}
          className="mt-1 h-10 w-full text-sm disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitButtonLabel}
        </Button>

        {/* Resend OTP */}
        {registrationStage !== 'logging-in' && (
          <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-sm">
            <span className="text-muted-foreground">
              {isEmailVerified
                ? 'Need a new verification code?'
                : "Didn't receive a code?"}
            </span>

            <button
              type="button"
              onClick={handleResendOtp}
              disabled={
                isSubmitting ||
                isResending ||
                resendRemaining > 0
              }
              className="cursor-pointer font-semibold text-primary underline-offset-4 transition-colors hover:underline disabled:cursor-not-allowed disabled:opacity-50 disabled:no-underline"
            >
              {isResending
                ? 'Sending code...'
                : resendRemaining > 0
                  ? `Resend in ${formatCountdown(resendRemaining)}`
                  : 'Resend code'}
            </button>
          </div>
        )}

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