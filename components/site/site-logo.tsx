import Link from 'next/link'
import { BookOpen } from 'lucide-react'
import { siteName } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('flex items-center gap-2.5 text-lg font-black tracking-tight whitespace-nowrap', className)}
    >
      <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full border-2 border-ink bg-accent">
        <BookOpen className="size-4 text-ink" />
      </span>
      {siteName}
    </Link>
  )
}
