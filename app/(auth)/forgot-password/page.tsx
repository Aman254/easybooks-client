import type { Metadata } from 'next'
import Link from 'next/link'

import { AuthShell } from '@/components/auth/auth-shell'
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form'

export const metadata: Metadata = {
  title: 'Forgot password | EasyBooks',
  description:
    'Recover access to your EasyBooks account.',
}

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Forgot password?"
      description="No worries. Enter your email and we'll help you get back to your reading journey."
      footer={
        <p>
          Remember your password?{' '}
          <Link
            href="/login"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <ForgotPasswordForm />
    </AuthShell>
  )
}