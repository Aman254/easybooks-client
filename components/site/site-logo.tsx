import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function SiteLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex shrink-0 items-center gap-1.5 whitespace-nowrap',
        className
      )}
    >
      <div className="relative size-14 shrink-0 overflow-hidden rounded-full">
        <Image
          src="/logo/easybooks-logo.jpg"
          alt="EasyBooks logo"
          fill
          sizes="56px"
          className="object-cover"
          priority
        />
      </div>

      <span className="text-lg font-extrabold tracking-tight text-foreground">
        Easy<span className="text-blue-600 dark:text-blue-400">Books</span>
      </span>
    </Link>
  )
}