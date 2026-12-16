import axios from 'axios'

import {
  refreshSession,
  logoutUser,
  type AuthResponse,
} from '@/lib/api/auth.api'

import { tokenManager } from '@/lib/auth/token-manager'

import type { AppStore } from '@/store/store'

import {
  setAuthenticatedUser,
  clearAuth,
} from '@/store/features/auth/auth.slice'

let refreshPromise: Promise<AuthResponse> | null = null
let logoutPromise: Promise<void> | null = null
let sessionVersion = 0

function isSessionInvalid(error: unknown): boolean {
  return (
    axios.isAxiosError(error) &&
    error.response?.status === 401
  )
}

export const sessionManager = {
  refresh(store: AppStore): Promise<AuthResponse> {
    if (logoutPromise) {
      return Promise.reject(
        new Error('Logout is in progress.'),
      )
    }

    if (refreshPromise) {
      return refreshPromise
    }

    const currentVersion = sessionVersion

    refreshPromise = refreshSession()
      .then((response) => {
        if (currentVersion !== sessionVersion) {
          throw new Error('Session has changed.')
        }

        tokenManager.setAccessToken(
          response.accessToken,
          response.expiresIn,
        )

        store.dispatch(
          setAuthenticatedUser(response.user),
        )

        return response
      })
      .catch((error: unknown) => {
        if (
          currentVersion === sessionVersion &&
          isSessionInvalid(error)
        ) {
          tokenManager.clear()
          store.dispatch(clearAuth())
        }

        throw error
      })
      .finally(() => {
        refreshPromise = null
      })

    return refreshPromise
  },

  logout(store: AppStore): Promise<void> {
    if (logoutPromise) {
      return logoutPromise
    }

    logoutPromise = (async () => {
      // Allow any pending cookie rotation to finish
      // before sending the logout request.
      if (refreshPromise) {
        await refreshPromise.catch(() => undefined)
      }

      await logoutUser()

      sessionVersion += 1

      tokenManager.clear()
      store.dispatch(clearAuth())
    })().finally(() => {
      logoutPromise = null
    })

    return logoutPromise
  },

  isLoggingOut(): boolean {
    return logoutPromise !== null
  },

  getSessionVersion(): number {
    return sessionVersion
  },
}