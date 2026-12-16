'use client'

import Link from 'next/link'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import {
  ChevronDown,
  LoaderCircle,
  LogOut,
  Settings,
} from 'lucide-react'

import type { AuthUser } from '@/store/features/auth/auth.types'

interface AccountMenuProps {
  user: Pick<AuthUser, 'firstName' | 'lastName' | 'email'>
  onLogout: () => Promise<void>
  isLoggingOut: boolean
}

export function AccountMenu({
  user,
  onLogout,
  isLoggingOut,
}: AccountMenuProps) {
  const fullName = [user.firstName, user.lastName]
    .filter(Boolean)
    .join(' ')

  const initial =
    user.firstName.trim().charAt(0).toUpperCase() || 'U'

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label="Open account menu"
          aria-busy={isLoggingOut}
          className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-opacity group-hover:opacity-90">
            {initial}
          </span>

          <ChevronDown
            aria-hidden="true"
            className="hidden size-3.5 text-muted-foreground transition-transform group-data-[state=open]:rotate-180 sm:block"
          />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={12}
          collisionPadding={16}
          className="z-50 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-card p-2 text-foreground shadow-[0_12px_32px_-12px_rgba(20,22,58,0.25)] outline-none"
        >
          {/* Account information */}
          <DropdownMenu.Label className="flex items-center gap-3 px-2.5 py-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
              {initial}
            </span>

            <div className="min-w-0 flex-1">
              <p
                title={fullName}
                className="truncate text-sm font-semibold"
              >
                {fullName}
              </p>

              <p
                title={user.email}
                className="mt-0.5 truncate text-xs font-normal text-muted-foreground"
              >
                {user.email}
              </p>
            </div>
          </DropdownMenu.Label>

          <DropdownMenu.Separator className="my-1 h-px bg-line" />

          {/* Settings */}
          <DropdownMenu.Item
            asChild
            disabled={isLoggingOut}
          >
            <Link
              href="/settings"
              className="flex cursor-pointer select-none items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium outline-none transition-colors data-[highlighted]:bg-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
            >
              <Settings
                aria-hidden="true"
                className="size-4 text-muted-foreground"
                strokeWidth={1.8}
              />

              Settings
            </Link>
          </DropdownMenu.Item>

          {/* Logout */}
          <DropdownMenu.Item
            disabled={isLoggingOut}
            onSelect={(event) => {
              event.preventDefault()

              if (!isLoggingOut) {
                void onLogout()
              }
            }}
            className="flex cursor-pointer select-none items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive outline-none transition-colors data-[highlighted]:bg-destructive/10 data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
          >
            {isLoggingOut ? (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
                strokeWidth={1.8}
              />
            ) : (
              <LogOut
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.8}
              />
            )}

            {isLoggingOut ? 'Signing out...' : 'Logout'}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}