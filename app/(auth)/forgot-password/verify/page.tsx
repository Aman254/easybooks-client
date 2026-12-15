import type { Metadata } from 'next'
import Link from 'next/link'

import { AuthShell } from '@/components/auth/auth-shell'
import { VerifyResetOtpForm } from '@/components/auth/verify-reset-otp-form'

export const metadata: Metadata = {
  title: 'Verify recovery code | EasyBooks',
  description:
    'Verify your email to securely reset your EasyBooks password.',
}

export default function VerifyResetOtpPage() {
  return (
    <AuthShell
      title="Check your email."
      description="Enter the verification code sent to your email to reset your password."
      footer={
        <p>
          Entered the wrong email?{' '}
          <Link
            href="/forgot-password"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Change email
          </Link>
        </p>
      }
    >
      <VerifyResetOtpForm email="you@example.com" />
    </AuthShell>
  )
}