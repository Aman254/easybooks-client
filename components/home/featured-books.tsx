import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Sparkles,
} from 'lucide-react'
import { BookCover } from '@/components/home/book-cover'
import { BookCard } from '@/components/home/book-card'
import { featuredBooks, formatPrice } from '@/lib/books'
import { buttonStyles } from '@/components/site/button'

export function FeaturedBooks() {
  const [spotlight, secondary, compact, ...remaining] = featuredBooks

  if (!spotlight) return null

  return (
    <section
      id="shop"
      aria-labelledby="shop-heading"
      className="scroll-mt-16 border-t border-line"
    >
      {/* Section heading */}
      <div className="px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <p className="text-xs font-bold tracking-widest text-primary uppercase">
          Curated for curious minds
        </p>

        <h2
          id="shop-heading"
          className="mt-2 text-2xl font-black tracking-tight sm:text-3xl"
        >
          Your next chapter awaits.
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
          New perspectives, unforgettable adventures and stories
          worth getting lost in.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-10">

        {/* Detailed spotlight book */}
        <article className="group relative overflow-hidden rounded-2xl border-2 border-ink bg-accent p-5 text-ink sm:col-span-2 sm:p-7 lg:col-span-7">

          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 size-72 rounded-full border-[40px] border-ink/5"
          />

          <div className="relative flex flex-col items-center gap-6 sm:flex-row">

            <div className="w-36 shrink-0 sm:w-40 lg:w-44">
              <BookCover
                book={spotlight}
                className="rotate-[-4deg] transition-transform duration-500 group-hover:rotate-0"
              />
            </div>

            <div className="flex flex-1 flex-col items-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-card px-3 py-1 text-xs font-bold text-foreground">
                <Sparkles className="size-3.5" />
                Editor&apos;s pick
              </span>

              <h3 className="mt-4 text-2xl font-black tracking-tight lg:text-3xl">
                {spotlight.title}
              </h3>

              <p className="mt-1 text-sm font-semibold opacity-70">
                {spotlight.author}
              </p>

              {spotlight.description && (
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed opacity-80">
                  {spotlight.description}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                {spotlight.genres?.slice(0, 3).map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-ink/30 px-3 py-1 text-xs font-semibold"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <span className="text-xl font-black">
                  {formatPrice(spotlight.price)}
                </span>

                <Link
                  href={`/books/${spotlight.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
                >
                  Explore book
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Minimal book spotlight */}
        {secondary && (
          <article className="group flex items-center gap-5 rounded-2xl border border-line bg-card p-5 lg:col-span-5">

            <div className="w-28 shrink-0 sm:w-32">
              <BookCover
                book={secondary}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />
            </div>

            <div className="flex flex-col items-start">
              <p className="text-[10px] font-bold tracking-widest text-primary uppercase">
                Worth your time
              </p>

              <h3 className="mt-2 text-lg font-black tracking-tight">
                {secondary.title}
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                {secondary.author}
              </p>

              {secondary.description && (
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {secondary.description}
                </p>
              )}

              <Link
                href={`/books/${secondary.id}`}
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary"
              >
                Discover book
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </article>
        )}

        {/* Personalized discovery card */}
        <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-ink bg-primary p-6 text-primary-foreground lg:col-span-4">

          <Sparkles
            aria-hidden="true"
            className="absolute -right-6 -bottom-6 size-40 opacity-10"
          />

          <div className="relative">
            <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-ink">
              <Sparkles className="size-5" />
            </span>

            <h3 className="mt-5 text-xl font-black tracking-tight">
              Not sure what to read?
            </h3>

            <p className="mt-2 text-sm leading-relaxed opacity-80">
              Find stories that match your interests, favorite
              genres and reading personality.
            </p>
          </div>

          <Link
            href="/signup"
            className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold"
          >
            Find my next read
            <ArrowRight className="size-4" />
          </Link>
        </article>

        {/* Compact book card */}
        {compact && (
          <article className="group flex items-center gap-4 rounded-2xl border border-line bg-card p-5 lg:col-span-4">

            <div className="w-24 shrink-0">
              <BookCover
                book={compact}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-widest text-primary uppercase">
                Fresh discovery
              </p>

              <h3 className="mt-2 line-clamp-2 text-base font-black">
                {compact.title}
              </h3>

              <p className="mt-1 truncate text-xs text-muted-foreground">
                {compact.author}
              </p>

              <p className="mt-3 text-sm font-black">
                {formatPrice(compact.price)}
              </p>

              <Link
                href={`/books/${compact.id}`}
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary"
              >
                Explore
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </article>
        )}

        {/* Free reading card */}
        <article className="flex flex-col justify-between rounded-2xl border border-ink bg-accent/20 p-6 lg:col-span-4">
          <div>
            <span className="flex size-11 items-center justify-center rounded-xl border border-ink bg-accent">
              <BookOpen className="size-5 text-ink" />
            </span>

            <h3 className="mt-5 text-xl font-black tracking-tight">
              Try a chapter.
              <br />
              Find your story.
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Read free book samples before choosing your next
              favorite.
            </p>
          </div>

          <Link
            href="/books?preview=true"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary"
          >
            Explore free reads
            <ArrowRight className="size-4" />
          </Link>
        </article>

        {/* Additional minimal books */}
        {remaining.slice(0, 4).map((book) => (
          <div
            key={book.id}
            className="rounded-2xl border border-line bg-card p-4 lg:col-span-3"
          >
            <BookCard book={book} />
          </div>
        ))}
      </div>

      {/* Explore CTA */}
      <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
        <p className="text-sm text-muted-foreground">
          Thousands of stories. Endless possibilities.
        </p>

        <Link
          href="/books"
          className={buttonStyles({
            className: 'h-11 rounded-full px-8',
          })}
        >
          Explore all books
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  )
}