import Link from 'next/link'
import { Menu } from 'lucide-react'
import { buttonStyles } from '@/components/site/button'
import { SiteLogo } from '@/components/site/site-logo'
import { siteNavigation } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 md:border-x md:border-line lg:px-8">
        <SiteLogo />

        <nav aria-label="Main" className="hidden md:block">
          {/* <ul className="flex items-center gap-7 text-sm font-semibold text-muted-foreground">
            {siteNavigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul> */}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login" className={buttonStyles({ variant: 'ghost', className: 'hidden h-9 sm:inline-flex' })}>
            Sign in
          </Link>
          <Link href="/signup" className={buttonStyles({ className: 'h-9' })}>
            Create account
          </Link>

          <details className="relative md:hidden">
            <summary
              aria-label="Open menu"
              className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-ink bg-card transition-colors hover:bg-accent [&::-webkit-details-marker]:hidden"
            >
              <Menu aria-hidden="true" className="size-4" />
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute top-11 right-0 z-50 w-56 rounded-2xl border border-line bg-card p-2 shadow-[0_12px_32px_-12px_rgba(20,22,58,0.25)]"
            >
              <ul className="flex flex-col">
                {siteNavigation.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-accent">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link href="/login" className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-accent">
                    Sign in
                  </Link>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
