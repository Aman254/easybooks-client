import { BookCard } from '@/components/home/book-card'
import { featuredBooks } from '@/lib/books'
import { Book, CoverTone } from '@/lib/books';

export function FeaturedBooks() {
  return (
    <section id="shop" aria-labelledby="shop-heading" className="scroll-mt-14 border-t border-line">
      <div className="flex flex-col gap-3 px-4 py-8 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-10 lg:py-10">
        <div>
          <p className="text-xs font-bold tracking-widest text-primary uppercase">Shop</p>
          <h2 id="shop-heading" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            Fresh on the shelf
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Recent arrivals, new and used. Prices are in rupees and the condition is noted on every listing.
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-px border-t border-line bg-line lg:grid-cols-4">
        {featuredBooks.map((book) => (
          <li key={book.id} className="bg-card p-3 transition-colors hover:bg-accent/25 sm:p-5">
            <BookCard book={book} />
          </li>
        ))}
      </ul>
    </section>
  )
}
