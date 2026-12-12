import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  Truck,
  Compass,
  type LucideIcon,
} from 'lucide-react'
import { buttonStyles } from '@/components/site/button'

const primaryCta = buttonStyles({
  className: 'h-11 px-6 text-sm',
})

const secondaryCta = buttonStyles({
  variant: 'secondary',
  className: 'h-11 px-6 text-sm',
})

const highlights: { icon: LucideIcon; label: string }[] = [
  {
    icon: Sparkles,
    label: 'Personalized recommendations',
  },
  {
    icon: BookOpen,
    label: 'Read free book samples',
  },
  {
    icon: Truck,
    label: 'Physical books delivered',
  },
]

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="grid lg:grid-cols-12"
    >
      <div className="flex flex-col justify-center px-4 py-10 sm:px-6 md:py-14 lg:col-span-7 lg:px-12 lg:py-20">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-ink bg-accent px-3 py-1 text-xs font-bold">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Your next adventure starts here
        </p>

        <h1
          id="hero-heading"
          className="mt-5 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Discover stories.
          <span className="block text-primary">
            Catch your next favorite.
          </span>
        </h1>

        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          A world of books, tailored to you. Discover personalized
          recommendations, explore new genres, read free samples,
          and order your favorite books right to your doorstep.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#shop" className={primaryCta}>
            <Compass aria-hidden="true" className="size-4" />
            Explore books
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>

          <Link href="/signup" className={secondaryCta}>
            Start your reading journey
          </Link>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {highlights.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2.5 text-xs font-semibold sm:text-sm"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink bg-card">
                <Icon
                  aria-hidden="true"
                  className="size-4 text-primary"
                />
              </span>

              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden border-t border-line lg:col-span-5 lg:aspect-auto lg:border-t-0 lg:border-l">
        <Image
          src="/images/hero2-img.png"
          alt="Explore a world of stories with EasyBooks"
          fill
          priority
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover"
        />

        <p className="absolute bottom-4 left-4 max-w-xs rotate-[-3deg] rounded-xl border-2 border-ink bg-accent px-3.5 py-2 text-base font-black shadow-[3px_3px_0_0_var(--ink)]">
          Every book is a new adventure.
        </p>
      </div>
    </section>
  )
}