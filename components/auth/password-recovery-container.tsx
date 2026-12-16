'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { CheckCircle2 } from 'lucide-react'

import { AuthShell } from '@/components/auth/auth-shell'
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form'
import { VerifyResetOtpForm } from '@/components/auth/verify-reset-otp-form'
import { ResetPasswordForm } from '@/components/auth/reset-password-form'
import { Button } from '@/components/site/button'

import type {
  ForgotPasswordResponse,
  VerifyPasswordResetOtpResponse,
} from '@/lib/api/auth.api'

type PasswordRecoveryState =
  | {
      stage: 'email'
    }
  | {
      stage: 'otp'
      email: string
      expiresAt: number
      resendAvailableAt: number
    }
  | {
      stage: 'password'
      email: string
      passwordResetToken: string
      expiresAt: number
    }
  | {
      stage: 'success'
    }

const stageContent = {
  email: {
    title: 'Forgot your password?',
    description:
      'Enter your registered email address to recover access to your EasyBooks account.',
  },

  otp: {
    title: 'Check your email.',
    description:
      'If an account exists with this email address, you will receive a verification code.',
  },

  password: {
    title: 'Reset your password.',
    description:
      'Choose a new password to securely access your EasyBooks account and continue your reading journey.',
  },

  success: {
    title: 'Password updated.',
    description:
      'Your password has been reset successfully. Sign in with your new password to continue.',
  },
} satisfies Record<
  PasswordRecoveryState['stage'],
  {
    title: string
    description: string
  }
>

export function PasswordRecoveryContainer() {
  const router = useRouter()

  const [state, setState] =
    useState<PasswordRecoveryState>({
      stage: 'email',
    })

  const content = stageContent[state.stage]

  function handleOtpSent(
    email: string,
    response: ForgotPasswordResponse,
  ) {
    const now = Date.now()

    setState({
      stage: 'otp',
      email,
      expiresAt:
        now + response.expiresIn * 1000,
      resendAvailableAt:
        now + response.resendAfter * 1000,
    })
  }

  function handleOtpResent(
    response: ForgotPasswordResponse,
  ) {
    const now = Date.now()

    setState((previous) => {
      if (previous.stage !== 'otp') {
        return previous
      }

      return {
        ...previous,
        expiresAt:
          now + response.expiresIn * 1000,
        resendAvailableAt:
          now + response.resendAfter * 1000,
      }
    })
  }

  function handleOtpVerified(
    response: VerifyPasswordResetOtpResponse,
  ) {
    const expiresAt =
      Date.now() + response.expiresIn * 1000

    setState((previous) => {
      if (previous.stage !== 'otp') {
        return previous
      }

      return {
        stage: 'password',
        email: previous.email,
        passwordResetToken:
          response.passwordResetToken,
        expiresAt,
      }
    })
  }

  function handleRestart() {
    setState({
      stage: 'email',
    })
  }

  function handlePasswordReset() {
    // Discard email and password reset token.
    setState({
      stage: 'success',
    })
  }

  return (
    <AuthShell
      title={content.title}
      description={content.description}
      footer={
        state.stage !== 'success' ? (
          <p>
            Back to{' '}
            <Link
              href="/login"
              replace
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </p>
        ) : null
      }
    >
      {state.stage !== 'success' && (
        <div className="mb-6 flex items-center gap-2">
          {['email', 'otp', 'password'].map(
            (stage, index) => {
              const currentIndex = [
                'email',
                'otp',
                'password',
              ].indexOf(state.stage)

              return (
                <div
                  key={stage}
                  aria-hidden="true"
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    index <= currentIndex
                      ? 'bg-primary'
                      : 'bg-muted'
                  }`}
                />
              )
            },
          )}

          <span className="ml-1 text-xs text-muted-foreground">
            {['email', 'otp', 'password'].indexOf(
              state.stage,
            ) + 1}
            /3
          </span>
        </div>
      )}

      {state.stage === 'email' && (
        <ForgotPasswordForm
          onSuccess={handleOtpSent}
        />
      )}

      {state.stage === 'otp' && (
        <VerifyResetOtpForm
          email={state.email}
          expiresAt={state.expiresAt}
          resendAvailableAt={
            state.resendAvailableAt
          }
          onSuccess={handleOtpVerified}
          onResend={handleOtpResent}
          onBack={handleRestart}
        />
      )}

      {state.stage === 'password' && (
        <ResetPasswordForm
          email={state.email}
          passwordResetToken={
            state.passwordResetToken
          }
          expiresAt={state.expiresAt}
          onSuccess={handlePasswordReset}
          onRestart={handleRestart}
        />
      )}

      {state.stage === 'success' && (
        <div className="flex flex-col items-center gap-5">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2
              className="size-8"
              aria-hidden="true"
            />
          </div>

          <Button
            type="button"
            onClick={() => router.replace('/login')}
            className="h-10 w-full text-sm"
          >
            Continue to sign in
          </Button>
        </div>
      )}
    </AuthShell>
  )
}