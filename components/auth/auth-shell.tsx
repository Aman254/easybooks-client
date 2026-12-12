import Image from 'next/image'
import Link from 'next/link'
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
      <div className="flex flex-col px-4 py-5 sm:px-8 lg:border-r lg:border-line lg:px-12">
        <header className="flex items-center justify-between gap-4">
          <SiteLogo />
          <Link href="/" className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
            Back to store
          </Link>
        </header>

        <main className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">
            <h1 className="text-3xl font-black tracking-tight">{title}</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            <div className="mt-6">{children}</div>
            <div className="mt-6 text-sm text-muted-foreground">{footer}</div>
          </div>
        </main>
      </div>

      <aside className="relative hidden lg:block">
        <Image src="/images/reading-corner.png" alt="" fill sizes="50vw" className="object-cover" />
      </aside>
    </div>
  )
}
