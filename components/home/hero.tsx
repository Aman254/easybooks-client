import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin, ShieldCheck, Truck, Wallet, type LucideIcon } from 'lucide-react'
import { buttonStyles } from '@/components/site/button'
import { formatPrice } from '@/lib/books'
import { storeDetails } from '@/lib/site'

const primaryCta = buttonStyles({ className: 'h-11 px-6 text-sm' })
const secondaryCta = buttonStyles({ variant: 'secondary', className: 'h-11 px-6 text-sm' })

const highlights: { icon: LucideIcon; label: string }[] = [
  { icon: Truck, label: `Free delivery over ${formatPrice(storeDetails.freeShippingThreshold)}` },
  { icon: Wallet, label: 'UPI, cards and cash on delivery' },
  { icon: ShieldCheck, label: 'Every used copy checked' },
]

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="grid lg:grid-cols-12">
      <div className="flex flex-col justify-center px-4 py-10 sm:px-6 md:py-14 lg:col-span-7 lg:px-12 lg:py-20">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-ink bg-accent px-3 py-1 text-xs font-bold">
          <MapPin aria-hidden="true" className="size-3.5" />
          Now delivering across India
        </p>
        <h1
          id="hero-heading"
          className="mt-5 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Catch your next great read.
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          New releases and carefully graded used books, delivered to your door anywhere in India. Pay with UPI, cards
          or cash on delivery.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#shop" className={primaryCta}>
            Shop books
            <ArrowRight aria-hidden="true" />
          </a>
          <Link href="/signup" className={secondaryCta}>
            Create an account
          </Link>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {highlights.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink bg-card">
                <Icon aria-hidden="true" className="size-3.5 text-primary" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative aspect-[4/3] border-t border-line lg:col-span-5 lg:aspect-auto lg:border-t-0 lg:border-l">
        <Image
          src="/images/hero-img.png"
          alt="A neat stack of hardcover books on a pale oak table"
          fill
          priority
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover"
        />
        <p className="absolute bottom-4 left-4 max-w-xs rotate-[-3deg] rounded-xl border-2 border-ink bg-accent px-3.5 py-2 text-base font-black shadow-[3px_3px_0_0_var(--ink)]">
          Graded, not guessed.
        </p>
      </div>
    </section>
  )
}
