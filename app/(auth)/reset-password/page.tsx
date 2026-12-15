import type { Metadata } from 'next'
import Link from 'next/link'

import { AuthShell } from '@/components/auth/auth-shell'
import { ResetPasswordForm } from '@/components/auth/reset-password-form'

export const metadata: Metadata = {
  title: 'Reset password | EasyBooks',
  description:
    'Create a new password for your EasyBooks account.',
}

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Reset your password."
      description="Choose a new password to securely access your EasyBooks account and continue your reading journey."
      footer={
        <p>
          Back to{' '}
          <Link
            href="/login"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <ResetPasswordForm />
    </AuthShell>
  )
}