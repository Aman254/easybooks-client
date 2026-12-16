import { z } from 'zod'

export const signUpSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(1, 'Enter your first name.'),

    lastName: z
      .string()
      .trim()
      .min(1, 'Enter your last name.'),

    email: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, 'Enter your email address.')
      .pipe(z.email('Enter a valid email address.')),

    password: z
      .string()
      .min(15, 'Use at least 15 characters.')
      .max(30, "Password must be between 15 to 30 characters"),

    confirmPassword: z
      .string()
      .min(1, 'Re-enter your password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })

export type SignUpFormData = z.infer<typeof signUpSchema>

export type SignUpErrors = Partial<
  Record<keyof SignUpFormData, string>
>

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, 'Enter your email address.')
    .pipe(z.email('Enter a valid email address.')),

  password: z
    .string()
    .min(1, 'Enter your password.'),
})

export type LoginFormData = z.infer<typeof loginSchema>

export type LoginErrors = Partial<
  Record<keyof LoginFormData, string>
>