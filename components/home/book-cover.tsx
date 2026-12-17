import { BookOpen } from "lucide-react";
import { useState } from "react";

export default function BookCover({ book }: { book: (typeof books)[number] }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className="relative aspect-[3/4] w-full overflow-hidden rounded-r-lg rounded-l-sm shadow-[5px_7px_0_#14163a20,0_10px_18px_#14163a20]"
      style={{ background: book.color }}
    >
      {book.cover && !failed ? (
        <img
          src={`https://covers.openlibrary.org/b/isbn/${book.cover}-L.jpg?default=false`}
          alt={`${book.title} cover`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full flex-col justify-between p-3 text-white">
          <BookOpen className="size-6 opacity-70" />
          <div>
            <p className="text-sm font-black leading-tight">{book.title}</p>
            <p className="mt-2 text-[10px] opacity-80">{book.author}</p>
          </div>
          <span className="text-[9px] uppercase tracking-widest opacity-70">
            {book.edition}
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/30 to-transparent" />
    </div>
  );
}
