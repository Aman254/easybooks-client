import axios, {
  type InternalAxiosRequestConfig,
} from 'axios'

import { privateApi } from '@/lib/api/axios'
import { tokenManager } from '@/lib/auth/token-manager'
import { sessionManager } from '@/lib/auth/session-manager'

import type { AppStore } from '@/store/store'

interface AuthRequestConfig
  extends InternalAxiosRequestConfig {
  _retry?: boolean
  _sessionVersion?: number
}

export function setupAuthInterceptors(store: AppStore) {
  // Request interceptor
  const requestInterceptor =
    privateApi.interceptors.request.use(
      async (config: AuthRequestConfig) => {
        if (
          sessionManager.isLoggingOut() ||
          store.getState().auth.status === 'unauthenticated'
        ) {
          throw new axios.CanceledError(
            'No active authentication session.',
          )
        }

        const sessionVersion =
          sessionManager.getSessionVersion()

        if (tokenManager.isExpired()) {
          await sessionManager.refresh(store)
        }

        if (
          sessionManager.isLoggingOut() ||
          sessionVersion !==
            sessionManager.getSessionVersion()
        ) {
          throw new axios.CanceledError(
            'Authentication session has changed.',
          )
        }

        const accessToken =
          tokenManager.getAccessToken()

        if (!accessToken) {
          throw new Error('Access token is unavailable.')
        }

        config.headers.set(
          'Authorization',
          `Bearer ${accessToken}`,
        )

        config._sessionVersion = sessionVersion

        return config
      },
    )

  // Response interceptor
  const responseInterceptor =
    privateApi.interceptors.response.use(
      (response) => response,

      async (error: unknown) => {
        if (!axios.isAxiosError(error)) {
          throw error
        }

        const originalRequest =
          error.config as AuthRequestConfig | undefined

        if (
          !originalRequest ||
          error.response?.status !== 401 ||
          originalRequest._retry ||
          sessionManager.isLoggingOut() ||
          store.getState().auth.status === 'unauthenticated' ||
          originalRequest._sessionVersion !==
            sessionManager.getSessionVersion()
        ) {
          throw error
        }

        originalRequest._retry = true

        const currentToken =
          tokenManager.getAccessToken()

        const previousAuthorization =
          originalRequest.headers.get('Authorization')

        // Another request may have already refreshed
        // the access token.
        if (
          !currentToken ||
          tokenManager.isExpired() ||
          previousAuthorization === `Bearer ${currentToken}`
        ) {
          await sessionManager.refresh(store)
        }

        if (
          sessionManager.isLoggingOut() ||
          originalRequest._sessionVersion !==
            sessionManager.getSessionVersion()
        ) {
          throw new axios.CanceledError(
            'Authentication session has changed.',
          )
        }

        return privateApi(originalRequest)
      },
    )

  // Remove interceptors when the provider unmounts.
  return () => {
    privateApi.interceptors.request.eject(
      requestInterceptor,
    )

    privateApi.interceptors.response.eject(
      responseInterceptor,
    )
  }
}