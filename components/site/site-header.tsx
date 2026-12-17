"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";

import { buttonStyles } from "@/components/site/button";
import { SiteLogo } from "@/components/site/site-logo";
import { AccountMenu } from "@/components/site/account-menu";

import { sessionManager } from "@/lib/auth/session-manager";
import { useAppSelector, useAppStore } from "@/store/hooks";

import {
  selectAuthUser,
  selectAuthStatus,
} from "@/store/features/auth/auth.slice";

export function SiteHeader() {
  const router = useRouter();
  const store = useAppStore();

  const user = useAppSelector(selectAuthUser);
  const authStatus = useAppSelector(selectAuthStatus);

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const logoutInProgress = useRef(false);

  const isLoggedIn = authStatus === "authenticated" && user !== null;

  const isInitializing = authStatus === "initializing";

  async function handleLogout() {
    if (logoutInProgress.current) return;

    logoutInProgress.current = true;

    setIsLoggingOut(true);
    setLogoutError(null);

    try {
      await sessionManager.logout(store);

      router.replace("/");
    } catch {
      setLogoutError("Unable to sign out. Please try again.");
    } finally {
      logoutInProgress.current = false;
      setIsLoggingOut(false);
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

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 md:border-x md:border-line lg:px-8">
        {/* Original logo */}
        <SiteLogo />

        {/* Header actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          {/* Sell a book */}
          <Link
            href="/sell"
            aria-label="Sell a book"
            className="inline-flex size-9 items-center justify-center gap-1.5 rounded-lg border border-accent bg-accent text-xs font-bold text-accent-foreground transition-colors hover:bg-accent/80 sm:w-auto sm:px-4"
          >
            <Plus className="size-4" strokeWidth={2.5} />

            <span className="hidden sm:inline">Sell a book</span>
          </Link>

          {/* Separator */}
          <div
            aria-hidden="true"
            className="hidden h-6 w-px bg-line sm:block"
          />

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
            <Link
              href="/login"
              className={buttonStyles({
                variant: "secondary",
                className: "h-9 px-4 text-xs",
              })}
            >
              Sign in
            </Link>
          )}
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
  );
}
