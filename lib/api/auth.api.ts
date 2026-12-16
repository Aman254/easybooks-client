import { publicApi,privateApi } from '@/lib/api/axios'
import type { AuthUser } from '@/store/features/auth/auth.types'

// ======================================================
// Registration OTP
// ======================================================

export interface SendRegistrationOtpRequest {
  email: string
}

export interface SendRegistrationOtpResponse {
  message: string
  expiresIn: number
  resendAfter: number
}

export async function sendRegistrationOtp(
  payload: SendRegistrationOtpRequest,
): Promise<SendRegistrationOtpResponse> {
  const response =
    await publicApi.post<SendRegistrationOtpResponse>(
      '/auth/register/send-otp',
      payload,
    )

  return response.data
}

// ======================================================
// Verify registration OTP
// ======================================================

export interface VerifyRegistrationOtpRequest {
  email: string
  otp: string
}

export interface VerifyRegistrationOtpResponse {
  message: string
  registrationToken: string
  expiresIn: number
}

export async function verifyRegistrationOtp(
  payload: VerifyRegistrationOtpRequest,
): Promise<VerifyRegistrationOtpResponse> {
  const response =
    await publicApi.post<VerifyRegistrationOtpResponse>(
      '/auth/register/verify-otp',
      payload,
    )

  return response.data
}

// ======================================================
// Register
// ======================================================

export interface RegisterRequest {
  firstName: string
  lastName: string | null
  email: string
  password: string
  registrationToken: string
}

export interface RegisterResponse {
  id: string
  firstName: string
  lastName: string | null
  email: string
  emailVerified: boolean
}

export async function registerUser(
  payload: RegisterRequest,
): Promise<RegisterResponse> {
  const response = await publicApi.post<RegisterResponse>(
    '/auth/register',
    payload,
  )

  return response.data
}

// ======================================================
// Login
// ======================================================

export interface LoginRequest {
  email: string
  password: string
}

export interface AuthResponse {
  accessToken: string
  tokenType: 'Bearer'
  expiresIn: number
  user: AuthUser
}

export async function loginUser(
  payload: LoginRequest,
): Promise<AuthResponse> {
  const response = await publicApi.post<AuthResponse>(
    '/auth/login',
    payload,
  )

  return response.data
}

// ======================================================
// Refresh session
// ======================================================

export async function refreshSession(): Promise<AuthResponse> {
  const response = await publicApi.post<AuthResponse>(
    '/auth/refresh',
  )

  return response.data
}

// ======================================================
// Logout
// ======================================================

export async function logoutUser(): Promise<void> {
  await publicApi.post('/auth/logout')
}

export async function getCurrentUser(): Promise<AuthUser> {
  const response = await privateApi.get<AuthUser>(
    '/auth/me',
  )

  return response.data
}

// Forgot password

export interface ForgotPasswordRequest {
  email: string
}

export interface ForgotPasswordResponse {
  message: string
  expiresIn: number
  resendAfter: number
}

export async function forgotPassword(
  payload: ForgotPasswordRequest,
): Promise<ForgotPasswordResponse> {
  const response =
    await publicApi.post<ForgotPasswordResponse>(
      '/auth/forgot-password',
      payload,
    )

  return response.data
}

// Verify password reset OTP

export interface VerifyPasswordResetOtpRequest {
  email: string
  otp: string
}

export interface VerifyPasswordResetOtpResponse {
  message: string
  passwordResetToken: string
  expiresIn: number
}

export async function verifyPasswordResetOtp(
  payload: VerifyPasswordResetOtpRequest,
): Promise<VerifyPasswordResetOtpResponse> {
  const response =
    await publicApi.post<VerifyPasswordResetOtpResponse>(
      '/auth/forgot-password/verify-otp',
      payload,
    )

  return response.data
}

// Reset password

export interface ResetPasswordRequest {
  email: string
  passwordResetToken: string
  newPassword: string
}

export async function resetPassword(
  payload: ResetPasswordRequest,
): Promise<void> {
  await publicApi.post(
    '/auth/reset-password',
    payload,
  )
}