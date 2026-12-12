import Link from 'next/link'
import { Heart, BookOpen } from 'lucide-react'
import { cacheLife } from 'next/cache'
import { SiteLogo } from '@/components/site/site-logo'
import { siteName, siteNavigation } from '@/lib/site'

async function getCurrentYear() {
  'use cache'

  cacheLife('max')

  return new Date().getFullYear()
}

export async function SiteFooter() {
  const currentYear = await getCurrentYear()

  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto max-w-7xl md:border-x md:border-line">
        <div className="grid gap-8 px-4 py-10 sm:px-6 md:grid-cols-[2fr_1fr_1fr] lg:px-8">
          {/* Brand */}
          <div className="flex max-w-sm flex-col gap-3">
            <SiteLogo />

            <p className="text-sm leading-relaxed text-muted-foreground">
              A world of stories, made for you. Discover new books,
              explore your favorite genres and build a collection
              you love.
            </p>

            <div className="mt-1 flex items-center gap-2 text-xs font-bold text-primary">
              <BookOpen
                className="size-4"
                aria-hidden="true"
              />
              Discover. Read. Collect.
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Explore">
            <p className="text-sm font-bold">Explore</p>

            <ul className="mt-3 flex flex-col gap-2.5 text-sm text-muted-foreground">
              {siteNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Account */}
          <nav aria-label="Account">
            <p className="text-sm font-bold">Your journey</p>

            <ul className="mt-3 flex flex-col gap-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/login"
                  className="transition-colors hover:text-primary"
                >
                  Sign in
                </Link>
              </li>

              <li>
                <Link
                  href="/signup"
                  className="transition-colors hover:text-primary"
                >
                  Join EasyBooks
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Copyright and developer credit */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-line px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {currentYear} {siteName}. All rights reserved.
          </p>

          <p className="flex flex-wrap items-center justify-center gap-1.5">
            Made with

            <Heart
              role="img"
              aria-label="love"
              className="size-3.5 fill-red-500 text-red-500"
            />

            by

            <span className="font-bold text-foreground">
              Aman
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}