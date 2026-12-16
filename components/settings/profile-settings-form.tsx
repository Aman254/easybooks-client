'use client'

import { useId, useState, type FormEvent } from 'react'
import { z } from 'zod'

import { Button } from '@/components/site/button'

import { useAppSelector } from '@/store/hooks'
import { selectAuthUser } from '@/store/features/auth/auth.slice'

import type { AuthUser } from '@/store/features/auth/auth.types'

const profileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'Enter your first name.')
    .max(100, 'First name is too long.'),

  lastName: z
    .string()
    .trim()
    .max(100, 'Last name is too long.'),
})

type ProfileValues = z.infer<typeof profileSchema>

type ProfileErrors = Partial<
  Record<keyof ProfileValues, string>
>

const inputClassName =
  'h-10 w-full rounded-md border border-line bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-muted/40 disabled:text-muted-foreground'

export function ProfileSettingsForm() {
  const user = useAppSelector(selectAuthUser)

  if (!user) return null

  return (
    <ProfileForm
      key={JSON.stringify([
        user.id,
        user.firstName,
        user.lastName,
      ])}
      user={user}
    />
  )
}

function ProfileForm({
  user,
}: {
  user: AuthUser
}) {
  const formId = useId()

  const savedProfile: ProfileValues = {
    firstName: user.firstName,
    lastName: user.lastName ?? '',
  }

  const [values, setValues] =
    useState<ProfileValues>(savedProfile)

  const [errors, setErrors] =
    useState<ProfileErrors>({})

  const [notice, setNotice] =
    useState<string | null>(null)

  const fullName = [
    user.firstName,
    user.lastName,
  ]
    .filter(Boolean)
    .join(' ')

  const initial =
    user.firstName.trim().charAt(0).toUpperCase() || 'U'

  const hasChanges =
    values.firstName !== savedProfile.firstName ||
    values.lastName !== savedProfile.lastName

  function handleChange(
    field: keyof ProfileValues,
    value: string,
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }))

    setNotice(null)
  }

  function handleCancel() {
    setValues(savedProfile)
    setErrors({})
    setNotice(null)
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    if (!hasChanges) return

    setErrors({})
    setNotice(null)

    const result = profileSchema.safeParse(values)

    if (!result.success) {
      const fieldErrors = z.flattenError(
        result.error,
      ).fieldErrors

      setErrors({
        firstName: fieldErrors.firstName?.[0],
        lastName: fieldErrors.lastName?.[0],
      })

      return
    }

    // TODO: Integrate update profile API.
    // Update Redux only after a successful API response.

    setNotice(
      'Profile saving is not available yet.',
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card">
      {/* Profile summary */}
      <div className="flex items-center gap-4 border-b border-line p-5 sm:p-6">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground sm:size-16 sm:text-2xl">
          {initial}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="break-words text-base font-bold tracking-tight sm:text-lg">
            {fullName}
          </h2>

          <p className="mt-0.5 break-all text-sm text-muted-foreground">
            {user.email}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Personal account
          </p>
        </div>
      </div>

      {/* Profile form */}
      <form noValidate onSubmit={handleSubmit}>
        <div className="flex flex-col gap-5 p-5 sm:p-6">
          {/* Section heading */}
          <div>
            <h3 className="text-lg font-bold tracking-tight">
              Personal information
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Update your name and how it appears on
              EasyBooks.
            </p>
          </div>

          {/* Name fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* First name */}
            <div className="flex min-w-0 flex-col gap-2">
              <label
                htmlFor={`${formId}-first-name`}
                className="text-sm font-medium"
              >
                First name
              </label>

              <input
                id={`${formId}-first-name`}
                name="firstName"
                type="text"
                autoComplete="given-name"
                placeholder="First name"
                value={values.firstName}
                onChange={(event) =>
                  handleChange(
                    'firstName',
                    event.target.value,
                  )
                }
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={
                  errors.firstName
                    ? `${formId}-first-name-error`
                    : undefined
                }
                className={`${inputClassName} ${
                  errors.firstName
                    ? 'border-destructive'
                    : ''
                }`}
              />

              {errors.firstName && (
                <p
                  id={`${formId}-first-name-error`}
                  role="alert"
                  className="text-xs text-destructive"
                >
                  {errors.firstName}
                </p>
              )}
            </div>

            {/* Last name */}
            <div className="flex min-w-0 flex-col gap-2">
              <label
                htmlFor={`${formId}-last-name`}
                className="text-sm font-medium"
              >
                Last name
              </label>

              <input
                id={`${formId}-last-name`}
                name="lastName"
                type="text"
                autoComplete="family-name"
                placeholder="Last name"
                value={values.lastName}
                onChange={(event) =>
                  handleChange(
                    'lastName',
                    event.target.value,
                  )
                }
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={
                  errors.lastName
                    ? `${formId}-last-name-error`
                    : undefined
                }
                className={`${inputClassName} ${
                  errors.lastName
                    ? 'border-destructive'
                    : ''
                }`}
              />

              {errors.lastName && (
                <p
                  id={`${formId}-last-name-error`}
                  role="alert"
                  className="text-xs text-destructive"
                >
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>

          {/* Read-only email */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor={`${formId}-email`}
              className="text-sm font-medium"
            >
              Email address
            </label>

            <input
              id={`${formId}-email`}
              type="email"
              value={user.email}
              disabled
              className={inputClassName}
            />

            <p className="text-xs leading-relaxed text-muted-foreground">
              Your email address cannot be changed at
              the moment.
            </p>
          </div>

          {/* Feedback */}
          <div role="status" aria-live="polite">
            {notice && (
              <div className="rounded-lg border border-line bg-muted/40 px-3 py-2.5 text-sm">
                {notice}
              </div>
            )}
          </div>
        </div>

        {/* Form actions */}
        <div className="flex flex-col-reverse gap-2 border-t border-line p-5 sm:flex-row sm:items-center sm:justify-end sm:p-6">
          <button
            type="button"
            onClick={handleCancel}
            disabled={!hasChanges}
            className="h-10 w-full cursor-pointer rounded-md border border-line px-4 text-sm font-semibold transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            Cancel
          </button>

          <Button
            type="submit"
            disabled={!hasChanges}
            className="h-10 w-full px-5 text-sm sm:w-auto"
          >
            Save changes
          </Button>
        </div>
      </form>
    </div>
  )
}