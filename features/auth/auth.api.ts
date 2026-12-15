import { authClient } from '@/lib/axios/auth-client'
import {
  apiClient,
  refreshSession,
} from '@/lib/axios/axios-instance'
import { tokenManager } from '@/lib/axios/token-manager'

import {
  loginRequestSchema,
  loginResponseSchema,
  authenticatedUserSchema,
  type LoginRequest,
} from './auth.schema'

export const authApi = {
  async login(payload: LoginRequest) {
    const body = loginRequestSchema.parse(payload)

    const { data } = await authClient.post<unknown>(
      '/auth/login',
      body,
    )

    const session = loginResponseSchema.parse(data)

    tokenManager.setAccessToken(session.accessToken)

    return session
  },

  async me() {
    const { data } = await apiClient.get<unknown>(
      '/auth/me',
    )

    return authenticatedUserSchema.parse(data)
  },

  async refresh() {
    return refreshSession()
  },

  async logout() {
    await authClient.post('/auth/logout')

    tokenManager.clearAccessToken()
  },
}