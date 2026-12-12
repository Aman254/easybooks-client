import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'
import { SignUpForm } from '@/components/auth/signup-form'

export const metadata: Metadata = {
  title: 'Create account | Folio Books',
  description: 'Create a Folio Books account to shop new and used books and track every order.',
}

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      description="One account for shopping new and used books and tracking every order."
      footer={
        <p>
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-foreground underline underline-offset-4">
            Sign in
          </Link>
        </p>
      }
    >
      <SignUpForm />
    </AuthShell>
  )
}
