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