import { z } from 'zod'

export const authenticatedUserSchema = z.object({
  id: z.uuid(),
  firstName: z.string(),
  lastName: z.string().nullable(),
  email: z.email().max(255),
  emailVerified: z.boolean(),
  role: z.enum(['CUSTOMER', 'ADMIN']),
})

export const loginRequestSchema = z.object({
  email: z.email().max(255),
  password: z.string().min(1).max(64),
})

export const loginResponseSchema = z.object({
  accessToken: z.string().min(1),
  tokenType: z.literal('Bearer'),
  expiresIn: z.number().int().positive(),
  user: authenticatedUserSchema,
})

export type AuthenticatedUser = z.infer<
  typeof authenticatedUserSchema
>

export type LoginRequest = z.infer<
  typeof loginRequestSchema
>

export type LoginResponse = z.infer<
  typeof loginResponseSchema
>

// Forgot password

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, 'Enter your email address.')
    .max(255, 'Email address is too long.')
    .pipe(z.email('Enter a valid email address.')),
})

export type ForgotPasswordFormData = z.infer<
  typeof forgotPasswordSchema
>

export type ForgotPasswordErrors = Partial<
  Record<keyof ForgotPasswordFormData, string>
>

// Verify password reset OTP

export const passwordResetOtpSchema = z.object({
  otp: z
    .string()
    .trim()
    .regex(
      /^[0-9]{6,8}$/,
      'Enter a valid verification code.',
    ),
})

export type PasswordResetOtpFormData = z.infer<
  typeof passwordResetOtpSchema
>

export type PasswordResetOtpErrors = Partial<
  Record<keyof PasswordResetOtpFormData, string>
>

// Reset password

export const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(
        15,
        'Password must be at least 15 characters.',
      )
      .max(
        64,
        'Password must not exceed 64 characters.',
      ),

    confirmPassword: z
      .string()
      .min(1, 'Confirm your new password.'),
  })
  .refine(
    (data) =>
      data.newPassword === data.confirmPassword,
    {
      message: 'Passwords do not match.',
      path: ['confirmPassword'],
    },
  )

export type ResetPasswordFormData = z.infer<
  typeof resetPasswordSchema
>

export type ResetPasswordErrors = Partial<
  Record<keyof ResetPasswordFormData, string>
>