'use client'

import { useEffect, type ReactNode } from 'react'

import { useAppStore } from '@/store/hooks'
import { clearAuth } from '@/store/features/auth/auth.slice'

import { tokenManager } from '@/lib/auth/token-manager'
import { sessionManager } from '@/lib/auth/session-manager'
import { setupAuthInterceptors } from '@/lib/api/auth-interceptors'

export function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const store = useAppStore()

  useEffect(() => {
    const cleanup = setupAuthInterceptors(store)

    let isActive = true

    async function initializeAuth() {
      if (
        store.getState().auth.status !== 'initializing'
      ) {
        return
      }

      try {
        await sessionManager.refresh(store)
      } catch {
        if (
          !isActive ||
          store.getState().auth.status !== 'initializing'
        ) {
          return
        }

        tokenManager.clear()
        store.dispatch(clearAuth())
      }
    }

    void initializeAuth()

    return () => {
      isActive = false
      cleanup()
    }
  }, [store])

  return <>{children}</>
}