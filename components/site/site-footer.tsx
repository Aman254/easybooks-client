"use client"
import Link from 'next/link'
import { SiteLogo } from '@/components/site/site-logo'
import { siteName, siteNavigation } from '@/lib/site'

export function SiteFooter() {
  // const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto max-w-7xl md:border-x md:border-line">
        <div className="grid gap-8 px-4 py-10 sm:px-6 md:grid-cols-[2fr_1fr_1fr] lg:px-8">
          <div className="flex max-w-sm flex-col gap-3">
            <SiteLogo />
            <p className="text-sm leading-relaxed text-muted-foreground">
              New and used books, graded honestly and delivered across India.
            </p>
          </div>

          <nav aria-label="Store">
            <p className="text-sm font-bold">Store</p>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm text-muted-foreground">
              {siteNavigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account">
            <p className="text-sm font-bold">Account</p>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/login" className="transition-colors hover:text-foreground">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/signup" className="transition-colors hover:text-foreground">
                  Create account
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-line px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Pay with UPI, cards, net banking or cash on delivery.</p>
          <p>
            {/* © {currentYear} {siteName}. All rights reserved. */}
          </p>
        </div>
      </div>
    </footer>
  )
}
