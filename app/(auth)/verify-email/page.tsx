import type { Metadata } from 'next'

import { AuthShell } from '@/components/auth/auth-shell'
import { VerifyEmailContainer } from '@/components/auth/verify-email-container'
import { BackToSignup } from '@/components/auth/back-to-signup'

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
          <BackToSignup />

        </p>
      }
    >
      <VerifyEmailContainer />
    </AuthShell>
  )
}