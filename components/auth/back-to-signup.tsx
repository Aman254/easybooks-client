'use client'

import Link from 'next/link'

import { useAppDispatch } from '@/store/hooks'
import { clearRegistrationDetails } from '@/store/features/registration/registration.slice'
import { useRegistration } from '@/components/providers/registration-provider'

export function BackToSignup() {
  const dispatch = useAppDispatch()
  const { clearPassword } = useRegistration()

  function handleBackToSignup() {
    dispatch(clearRegistrationDetails())
    clearPassword()
  }

  return (
    <Link
      href="/signup"
      replace
      onClick={handleBackToSignup}
      className="font-semibold text-primary underline-offset-4 hover:underline"
    >
      Back to sign up
    </Link>
  )
}