import { BookCover } from '@/components/home/book-cover'
import { type Book, formatCondition, formatPrice } from '@/lib/books'
import { cn } from '@/lib/utils'

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="flex h-full flex-col gap-3">
      <BookCover book={book} className="w-full" />
      <div className="flex flex-1 flex-col gap-0.5">
        <h3 className="text-sm leading-snug font-bold tracking-tight">{book.title}</h3>
        <p className="text-xs text-muted-foreground">{book.author}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="text-base font-black tabular-nums">{formatPrice(book.price)}</span>
          <span
            className={cn(
              'rounded-full border border-ink px-2 py-0.5 text-xs font-bold',
              book.condition === 'New' ? 'bg-accent' : 'bg-card',
            )}
          >
            {formatCondition(book.condition)}
          </span>
        </div>
      </div>
    </article>
  )
}
