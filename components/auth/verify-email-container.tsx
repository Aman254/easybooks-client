'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import VerifyEmailForm from '@/components/auth/verify-email-form'

import { useRegistration } from '@/components/providers/registration-provider'

import { useAppDispatch, useAppSelector } from '@/store/hooks'

import {
  selectRegistrationDetails,
  selectRegistrationOtpDetails,
  clearRegistrationDetails,
} from '@/store/features/registration/registration.slice'

type RegistrationRedirect = '/' | '/login'

export function VerifyEmailContainer() {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const details = useAppSelector(selectRegistrationDetails)
  const otpDetails = useAppSelector(selectRegistrationOtpDetails)

  const { password, clearPassword } = useRegistration()

  const [redirectTo, setRedirectTo] =
    useState<RegistrationRedirect | null>(null)

  const hasRegistrationSession = Boolean(
    details && otpDetails && password
  )

  useEffect(() => {
    // Registration has been completed.
    if (redirectTo) {
      router.replace(redirectTo)
      return
    }

    // Prevent direct access without a registration session.
    if (!hasRegistrationSession) {
      router.replace('/signup')
    }
  }, [hasRegistrationSession, redirectTo, router])

  function handleRegistrationSuccess(isAuthenticated: boolean) {
    // Decide where the user should go.
    setRedirectTo(isAuthenticated ? '/' : '/login')

    // Clear temporary registration data.
    dispatch(clearRegistrationDetails())
    clearPassword()
  }

  if (
    redirectTo ||
    !details ||
    !otpDetails ||
    !hasRegistrationSession
  ) {
    return null
  }

  return (
    <VerifyEmailForm
      email={details.email}
      otpDetails={otpDetails}
      onRegistrationSuccess={handleRegistrationSuccess}
    />
  )
}