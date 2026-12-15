import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from 'axios'

import { authClient } from './auth-client'
import { tokenManager } from './token-manager'
import {
  loginResponseSchema,
  type LoginResponse,
} from '@/features/auth/auth.schema'

interface RetryRequestConfig
  extends InternalAxiosRequestConfig {
  _retry?: boolean
  _accessToken?: string | null
}

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  timeout: 15000,
  headers: {
    Accept: 'application/json',
  },
})

let refreshPromise: Promise<LoginResponse> | null = null

let onSessionExpired: (() => void) | undefined

export function setSessionExpiredHandler(
  handler: () => void,
) {
  onSessionExpired = handler

  return () => {
    if (onSessionExpired === handler) {
      onSessionExpired = undefined
    }
  }
}

/**
 * Refresh the access token.
 * Concurrent requests share the same refresh promise.
 */
export function refreshSession(): Promise<LoginResponse> {
  if (!refreshPromise) {
    refreshPromise = authClient
      .post<unknown>('/auth/refresh')
      .then(({ data }) => {
        const session = loginResponseSchema.parse(data)

        tokenManager.setAccessToken(session.accessToken)

        return session
      })
      .catch((error: unknown) => {
        if (
          axios.isAxiosError(error) &&
          error.response?.status === 401
        ) {
          tokenManager.clearAccessToken()
          onSessionExpired?.()
        }

        throw error
      })
      .finally(() => {
        refreshPromise = null
      })
  }

  return refreshPromise
}

/**
 * Request interceptor
 */
apiClient.interceptors.request.use(
  (config: RetryRequestConfig) => {
    const accessToken = tokenManager.getAccessToken()

    config._accessToken = accessToken

    if (accessToken) {
      config.headers.set(
        'Authorization',
        `Bearer ${accessToken}`,
      )
    }

    return config
  },
  (error: AxiosError) => {
    return Promise.reject(error)
  },
)

/**
 * Response interceptor
 */
apiClient.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest =
      error.config as RetryRequestConfig | undefined

    if (
      !originalRequest ||
      error.response?.status !== 401 ||
      originalRequest._retry
    ) {
      return Promise.reject(error)
    }

    originalRequest._retry = true

    try {
      const currentToken = tokenManager.getAccessToken()

      // Another request may have already refreshed the token.
      if (
        currentToken &&
        currentToken !== originalRequest._accessToken
      ) {
        originalRequest.headers.set(
          'Authorization',
          `Bearer ${currentToken}`,
        )

        return apiClient(originalRequest)
      }

      const session = await refreshSession()

      originalRequest.headers.set(
        'Authorization',
        `Bearer ${session.accessToken}`,
      )

      return apiClient(originalRequest)
    } catch (refreshError) {
      return Promise.reject(refreshError)
    }
  },
)