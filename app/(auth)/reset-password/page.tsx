import type { Metadata } from 'next'

import { PasswordRecoveryContainer } from '@/components/auth/password-recovery-container'

export const instant = false

export const metadata: Metadata = {
  title: 'Reset password | EasyBooks',
  description:
    'Recover access to your EasyBooks account and reset your password securely.',
}

export default function ResetPasswordPage() {
  return <PasswordRecoveryContainer />
}