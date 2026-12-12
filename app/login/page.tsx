import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'
import { LoginForm } from '@/components/auth/login-form'

export const metadata: Metadata = {
  title: 'Sign in | Folio Books',
  description: 'Sign in to your Folio Books account to track your orders.',
}

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to track your orders and manage your account."
      footer={
        <p>
          New to Folio?{' '}
          <Link href="/signup" className="font-medium text-foreground underline underline-offset-4">
            Create an account
          </Link>
        </p>
      }
    >
      <LoginForm />
    </AuthShell>
  )
}
