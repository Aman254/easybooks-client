import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { BookCover } from '@/components/home/book-cover'
import { type Book } from '@/lib/books'

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="group flex h-full flex-col gap-3">
      <Link
        href={`/books/${book.id}`}
        className="relative block"
      >
        <BookCover
          book={book}
          className="w-full transition-transform duration-300 group-hover:-translate-y-1"
        />

        <span className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full border border-ink bg-accent text-ink transition-transform duration-300 group-hover:rotate-12">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap gap-1.5">
          {book.genres?.slice(0, 2).map((genre) => (
            <span
              key={genre}
              className="rounded-full border border-line bg-accent/20 px-2 py-0.5 text-[10px] font-semibold"
            >
              {genre}
            </span>
          ))}
        </div>

        <h3 className="line-clamp-2 text-sm leading-snug font-bold tracking-tight group-hover:text-primary">
          <Link href={`/books/${book.id}`}>
            {book.title}
          </Link>
        </h3>

        <p className="text-xs text-muted-foreground">
          {book.author}
        </p>

        {book.description && (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {book.description}
          </p>
        )}

        <Link
          href={`/books/${book.id}`}
          className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-bold text-primary hover:underline"
        >
          View details
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}