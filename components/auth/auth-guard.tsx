'use client'

import { useEffect, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'

import { useAppSelector } from '@/store/hooks'
import { selectAuthStatus } from '@/store/features/auth/auth.slice'

export function AuthGuard({
  children,
}: {
  children: ReactNode
}) {
  const router = useRouter()

  const authStatus = useAppSelector(selectAuthStatus)

  useEffect(() => {
    if (authStatus === 'unauthenticated') {
      router.replace('/login')
    }
  }, [authStatus, router])

  if (authStatus !== 'authenticated') {
    return null
  }

  return <>{children}</>
}