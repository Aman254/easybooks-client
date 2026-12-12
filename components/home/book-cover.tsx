import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Book, CoverTone } from '@/lib/books';

const toneClasses: Record<CoverTone, string> = {
  primary: 'bg-primary text-primary-foreground',
  accent: 'bg-accent text-ink',
  ink: 'bg-ink text-background',
  paper: 'bg-card text-ink',
}

export function BookCover({ book, className }: { book: Book; className?: string }) {
  if (book.coverImage) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'relative aspect-[2/3] overflow-hidden rounded-xl border-2 border-ink shadow-[2px_2px_0_0_var(--ink)]',
          className,
        )}
      >
        <Image
          src={book.coverImage}
          alt=""
          fill
          sizes="(min-width: 1024px) 20vw, 45vw"
          className="object-cover"
        />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-xl border-2 border-ink p-4 pl-6 shadow-[2px_2px_0_0_var(--ink)]',
        toneClasses[book.tone],
        className,
      )}
    >
      <span className="absolute inset-y-0 left-3 w-px bg-current opacity-20" />
      <p className="text-lg leading-tight font-black tracking-tight text-balance sm:text-xl">{book.title}</p>
      <p className="text-xs font-bold tracking-widest uppercase">{book.author}</p>
    </div>
  )
}
