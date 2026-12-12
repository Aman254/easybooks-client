import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { BookCard } from '@/components/home/book-card'
import { type Book } from '@/lib/books'

interface BookCollectionProps {
  id: string
  label: string
  title: string
  description?: string
  books: Book[]
  viewAllHref?: string
}

export function BookCollection({
  id,
  label,
  title,
  description,
  books,
  viewAllHref,
}: BookCollectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-16 border-t border-line"
    >
      <div className="flex items-end justify-between gap-4 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div>
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            {label}
          </p>

          <h2
            id={`${id}-heading`}
            className="mt-2 text-2xl font-black tracking-tight sm:text-3xl"
          >
            {title}
          </h2>

          {description && (
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-foreground"
          >
            View all
            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>

      <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-2 pb-6 sm:gap-5 sm:px-6 lg:px-10 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
        {books.map((book) => (
          <li
            key={book.id}
            className="w-36 shrink-0 snap-start sm:w-44 lg:w-48"
          >
            <BookCard book={book} />
          </li>
        ))}
      </ul>
    </section>
  )
}