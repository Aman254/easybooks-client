import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { SiteLogo } from '@/components/site/site-logo'

export function AuthShell({
  title,
  description,
  footer,
  children,
}: {
  title: string
  description: string
  footer: ReactNode
  children: ReactNode
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Left panel */}
      <div className="relative flex flex-col overflow-hidden px-4 py-5 sm:px-8 lg:border-r lg:border-line lg:px-12">
        {/* Header */}
        <header className="relative z-10 flex items-center justify-between gap-4">
          <SiteLogo />

          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            Back to home

            <ArrowUpRight
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </header>

        {/* Authentication content */}
        <main className="flex flex-1 items-center justify-center py-16 sm:py-20">
          <div className="relative w-full max-w-md px-5 py-8 sm:px-8 sm:py-10">
            {/* Decorative intersecting lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none"
            >
              {/* Top horizontal line */}
              <div className="absolute top-0 left-1/2 h-px w-[200vw] -translate-x-1/2 bg-line" />

              {/* Bottom horizontal line */}
              <div className="absolute bottom-0 left-1/2 h-px w-[200vw] -translate-x-1/2 bg-line" />

              {/* Left vertical line */}
              <div className="absolute -top-12 -bottom-12 left-0 w-px bg-line sm:-top-20 sm:-bottom-20" />

              {/* Right vertical line */}
              <div className="absolute -top-12 -bottom-12 right-0 w-px bg-line sm:-top-20 sm:-bottom-20" />

              {/* Top-left intersection */}
              <div className="absolute top-0 left-0 size-2.5 -translate-x-1/2 -translate-y-1/2">
                <div className="absolute top-1/2 h-px w-full bg-foreground/50" />
                <div className="absolute left-1/2 h-full w-px bg-foreground/50" />
              </div>

              {/* Top-right intersection */}
              <div className="absolute top-0 right-0 size-2.5 translate-x-1/2 -translate-y-1/2">
                <div className="absolute top-1/2 h-px w-full bg-foreground/50" />
                <div className="absolute left-1/2 h-full w-px bg-foreground/50" />
              </div>

              {/* Bottom-left intersection */}
              <div className="absolute bottom-0 left-0 size-2.5 -translate-x-1/2 translate-y-1/2">
                <div className="absolute top-1/2 h-px w-full bg-foreground/50" />
                <div className="absolute left-1/2 h-full w-px bg-foreground/50" />
              </div>

              {/* Bottom-right intersection */}
              <div className="absolute right-0 bottom-0 size-2.5 translate-x-1/2 translate-y-1/2">
                <div className="absolute top-1/2 h-px w-full bg-foreground/50" />
                <div className="absolute left-1/2 h-full w-px bg-foreground/50" />
              </div>
            </div>

            {/* Form content */}
            <div className="relative z-10">
              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                {title}
              </h1>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>

              <div className="mt-8">{children}</div>

              <div className="mt-6 text-sm text-muted-foreground">
                {footer}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Right artwork panel */}
      <aside className="relative hidden overflow-hidden lg:block">
        <Image
          src="/images/login-img.png"
          alt=""
          fill
          sizes="50vw"
          className="object-cover"
        />
      </aside>
    </div>
  )
}