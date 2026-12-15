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

export function VerifyEmailContainer() {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const details = useAppSelector(selectRegistrationDetails)
  const otpDetails = useAppSelector(selectRegistrationOtpDetails)

  const { password, clearPassword } = useRegistration()

  const [isRegistrationComplete, setIsRegistrationComplete] =
    useState(false)

  const hasRegistrationSession = Boolean(
    details && otpDetails && password
  )

  useEffect(() => {
    if (isRegistrationComplete) {
      router.replace('/login')
      return
    }

    if (!hasRegistrationSession) {
      router.replace('/signup')
    }
  }, [hasRegistrationSession, isRegistrationComplete, router])

  function handleRegistrationSuccess() {
    setIsRegistrationComplete(true)

    dispatch(clearRegistrationDetails())
    clearPassword()
  }

  if (
    isRegistrationComplete ||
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