import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'
import { LoginForm } from '@/components/auth/login-form'

export const metadata: Metadata = {
  title: 'Sign in | EasyBooks',
  description:
    'Sign in to EasyBooks and continue your reading journey.',
}
export const instant = false

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back."
      description="Your next chapter is waiting. Sign in to continue your reading journey."
      footer={
        <p>
          New to EasyBooks?{' '}
          <Link
            href="/signup"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <LoginForm />
    </AuthShell>
  )
}