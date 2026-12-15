export interface RegistrationDetails {
  firstName: string
  lastName: string
  email: string
}

export interface RegistrationOtpDetails {
  expiresIn: number
  resendAfter: number
  sentAt: number
}

export interface RegistrationState {
  details: RegistrationDetails | null
  otpDetails: RegistrationOtpDetails | null
}