import axios from 'axios'

const AUTH_API_URL =
  `http://localhost:8080/api/v1/auth`

// Send OTP

export interface SendRegistrationOtpRequest {
  email: string
}

export interface SendRegistrationOtpResponse {
  message: string
  expiresIn: number
  resendAfter: number
}

export async function sendRegistrationOtp(
  payload: SendRegistrationOtpRequest
): Promise<SendRegistrationOtpResponse> {
  const response = await axios.post<SendRegistrationOtpResponse>(
    `${AUTH_API_URL}/register/send-otp`,
    payload
  )

  return response.data
}

// Verify OTP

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
  payload: VerifyRegistrationOtpRequest
): Promise<VerifyRegistrationOtpResponse> {
  const response = await axios.post<VerifyRegistrationOtpResponse>(
    `${AUTH_API_URL}/register/verify-otp`,
    payload
  )

  return response.data
}

// Register User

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
  payload: RegisterRequest
): Promise<RegisterResponse> {
  const response = await axios.post<RegisterResponse>(
    `${AUTH_API_URL}/register`,
    payload
  )

  return response.data
}