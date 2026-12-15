import type { Metadata } from 'next'
import Link from 'next/link'

import { AuthShell } from '@/components/auth/auth-shell'
import { VerifyEmailForm } from '@/components/auth/verify-email-form'

export const metadata: Metadata = {
  title: 'Verify email | EasyBooks',
  description:
    'Verify your email address to complete your EasyBooks registration.',
}

export default function VerifyEmailPage() {
  return (
    <AuthShell
      title="Verify your email."
      description="One last step before your reading journey begins. Enter the verification code sent to your email."
      footer={
        <p>
          Entered the wrong email?{' '}
          <Link
            href="/signup"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Back to sign up
          </Link>
        </p>
      }
    >
      <VerifyEmailForm email="you@example.com" />
    </AuthShell>
  )
}