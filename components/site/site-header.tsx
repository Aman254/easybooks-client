'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Menu } from 'lucide-react'

import { buttonStyles } from '@/components/site/button'
import { SiteLogo } from '@/components/site/site-logo'
import { AccountMenu } from '@/components/site/account-menu'

import { siteNavigation } from '@/lib/site'
import { sessionManager } from '@/lib/auth/session-manager'

import {
  useAppSelector,
  useAppStore,
} from '@/store/hooks'

import {
  selectAuthUser,
  selectAuthStatus,
} from '@/store/features/auth/auth.slice'

export function SiteHeader() {
  const router = useRouter()
  const store = useAppStore()

  const user = useAppSelector(selectAuthUser)
  const authStatus = useAppSelector(selectAuthStatus)

  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const [logoutError, setLogoutError] =
    useState<string | null>(null)

  const logoutInProgress = useRef(false)

  const isLoggedIn =
    authStatus === 'authenticated' && user !== null

  const isInitializing =
    authStatus === 'initializing'

  async function handleLogout() {
    if (logoutInProgress.current) return

    logoutInProgress.current = true

    setIsLoggingOut(true)
    setLogoutError(null)

    try {
      await sessionManager.logout(store)

      router.replace('/')
    } catch {
      setLogoutError(
        'Unable to sign out. Please try again.',
      )
    } finally {
      logoutInProgress.current = false
      setIsLoggingOut(false)
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      {/* Accessibility */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 md:border-x md:border-line lg:px-8">
        {/* Logo */}
        <SiteLogo />

        {/* Desktop navigation */}
        <nav
          aria-label="Main"
          className="hidden md:block"
        >
          <ul className="flex items-center gap-6">
            {siteNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Account and mobile navigation */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Authentication state */}
          {isInitializing ? (
            <div
              role="status"
              aria-label="Loading account"
              className="size-9 animate-pulse rounded-full bg-muted"
            />
          ) : isLoggedIn && user ? (
            <AccountMenu
              user={user}
              onLogout={handleLogout}
              isLoggingOut={isLoggingOut}
            />
          ) : (
            <>
              <Link
                href="/login"
                className={buttonStyles({
                  variant: 'ghost',
                  className: 'hidden h-9 sm:inline-flex',
                })}
              >
                Sign in
              </Link>

              <Link
                href="/signup"
                className={buttonStyles({
                  className: 'h-9 whitespace-nowrap',
                })}
              >
                Create account
              </Link>
            </>
          )}

          {/* Mobile navigation */}
          <details className="relative md:hidden">
            <summary
              aria-label="Open menu"
              className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-ink bg-card transition-colors hover:bg-accent [&::-webkit-details-marker]:hidden"
            >
              <Menu
                aria-hidden="true"
                className="size-4"
              />
            </summary>

            <nav
              aria-label="Mobile"
              className="absolute top-11 right-0 z-50 w-56 rounded-2xl border border-line bg-card p-2 shadow-[0_12px_32px_-12px_rgba(20,22,58,0.25)]"
            >
              <ul className="flex flex-col">
                {siteNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}

                {authStatus === 'unauthenticated' && (
                  <li className="mt-1 border-t border-line pt-1">
                    <Link
                      href="/login"
                      className="block rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-accent"
                    >
                      Sign in
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          </details>
        </div>
      </div>

      {/* Logout error */}
      {logoutError && (
        <div
          role="alert"
          className="border-t border-line px-4 py-2 text-center text-xs text-destructive"
        >
          {logoutError}
        </div>
      )}
    </header>
  )
}