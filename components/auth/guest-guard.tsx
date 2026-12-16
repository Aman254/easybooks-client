'use client'

import { useEffect, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'

import { useAppSelector } from '@/store/hooks'
import { selectAuthStatus } from '@/store/features/auth/auth.slice'

export function GuestGuard({
  children,
}: {
  children: ReactNode
}) {
  const router = useRouter()

  const authStatus = useAppSelector(selectAuthStatus)

  useEffect(() => {
    if (authStatus === 'authenticated') {
      router.replace('/')
    }
  }, [authStatus, router])

  if (authStatus !== 'unauthenticated') {
    return null
  }

  return <>{children}</>
}