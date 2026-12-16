import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

import { ProfileSettingsForm } from '@/components/settings/profile-settings-form'

export const metadata: Metadata = {
  title: 'Settings | EasyBooks',
  description:
    'Manage your EasyBooks account and personal information.',
}

export const instant = false

export default function SettingsPage() {
  return (
    <main
      id="main"
      className="mx-auto min-h-[calc(100dvh-3.5rem)] max-w-7xl px-4 py-8 sm:px-6 sm:py-12 md:border-x md:border-line lg:px-8"
    >
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm"
      >
        <Link
          href="/"
          className="transition-colors hover:text-primary"
        >
          Home
        </Link>

        <ChevronRight
          aria-hidden="true"
          className="size-3.5"
        />

        <span
          aria-current="page"
          className="text-foreground"
        >
          Settings
        </span>
      </nav>

      {/* Page heading */}
      <div className="mt-6 border-b border-line pb-6">
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          Settings.
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Manage your EasyBooks account and personal information.
        </p>
      </div>

      {/* Settings content */}
      <section className="mt-6 max-w-2xl sm:mt-8">
        <ProfileSettingsForm />
      </section>
    </main>
  )
}