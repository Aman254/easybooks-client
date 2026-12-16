export type UserRole = 'CUSTOMER' | 'ADMIN'

export interface AuthUser {
  id: string
  firstName: string
  lastName: string | null
  email: string
  emailVerified: boolean
  role: UserRole
}

export type AuthStatus =
  | 'initializing'
  | 'authenticated'
  | 'unauthenticated'

export interface AuthState {
  user: AuthUser | null
  status: AuthStatus
}