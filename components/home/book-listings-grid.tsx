import { ArrowRight, Heart, MapPin } from "lucide-react";
import Link from "next/link";
import BookCover from "./book-cover";
import { useState } from "react";

const books = [
  {
    id: "ncert-physics",
    title: "NCERT Physics, Class XII",
    author: "NCERT",
    edition: "Part I & II",
    category: "School & NCERT",
    price: 180,
    original: 320,
    condition: "Good",
    city: "Hyderabad",
    cover: "",
    color: "#2358a6",
  },
  {
    id: "hc-verma",
    title: "Concepts of Physics",
    author: "H. C. Verma",
    edition: "Volume 1",
    category: "JEE & IIT",
    price: 250,
    original: 525,
    condition: "Like new",
    city: "Delhi",
    cover: "9788177091878",
    color: "#b16a29",
  },
  {
    id: "oswaal",
    title: "CBSE Question Bank",
    author: "Oswaal Books",
    edition: "Class 10 · Mathematics",
    category: "School & NCERT",
    price: 220,
    original: 599,
    condition: "Good",
    city: "Pune",
    cover: "",
    color: "#c33945",
  },
  {
    id: "grewal",
    title: "Higher Engineering Mathematics",
    author: "B. S. Grewal",
    edition: "44th edition",
    category: "Engineering",
    price: 380,
    original: 950,
    condition: "Good",
    city: "Hyderabad",
    cover: "9788193328491",
    color: "#264a70",
  },
  {
    id: "neet-biology",
    title: "Objective NCERT at Your Fingertips",
    author: "MTG",
    edition: "Biology",
    category: "NEET & Medical",
    price: 350,
    original: 750,
    condition: "Like new",
    city: "Bengaluru",
    cover: "",
    color: "#287c60",
  },
];

export default function BookListingsGrid() {
  const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  function toggleSaved(id: string) {
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }
  const [saved, setSaved] = useState<string[]>([]);
  return (
    <section
      id="listings"
      className="scroll-mt-32 border-t border-line/70 pt-8"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-primary">
            The book exchange
          </p>
          <h2 className="mt-1 text-2xl font-black sm:text-3xl">
            Recently listed books
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Sample marketplace listings · {books.length} books
          </p>
        </div>
        <Link
          href="/books"
          className="inline-flex items-center gap-2 text-sm font-bold text-primary"
        >
          View all books <ArrowRight className="size-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {books.map((b) => (
          <article
            key={b.id}
            className="group overflow-hidden rounded-2xl border border-line bg-card transition hover:border-primary/40 hover:shadow-md"
          >
            <div className="relative flex justify-center bg-secondary/70 px-8 py-6">
              <Link
                href={`/books/${b.id}`}
                className="w-full max-w-[125px] transition group-hover:-translate-y-1"
              >
                <BookCover book={b} />
              </Link>
              <button
                type="button"
                aria-label={`Save ${b.title}`}
                aria-pressed={saved.includes(b.id)}
                onClick={() => toggleSaved(b.id)}
                className="absolute right-2 top-2 rounded-full border border-line bg-white p-2"
              >
                <Heart
                  className={`size-4 ${saved.includes(b.id) ? "fill-primary text-primary" : "text-ink"}`}
                />
              </button>
              <span className="absolute bottom-2 left-2 rounded-md bg-white px-2 py-1 text-[10px] font-bold text-ink">
                {b.condition}
              </span>
            </div>
            <div className="p-3 sm:p-4">
              <Link
                href={`/books/${b.id}`}
                className="line-clamp-2 min-h-10 text-sm font-bold leading-5 hover:text-primary"
              >
                {b.title}
              </Link>
              <p className="mt-1 truncate text-xs text-muted-foreground">
                {b.author}
              </p>
              <p className="mt-1 truncate text-[10px] text-muted-foreground">
                {b.edition}
              </p>
              <div className="mt-3 flex flex-wrap items-baseline gap-2">
                <span className="text-lg font-black">{money(b.price)}</span>
                <span className="text-xs text-muted-foreground line-through">
                  {money(b.original)}
                </span>
                <span className="rounded bg-[#e1f4e9] px-1.5 py-0.5 text-[10px] font-bold text-[#17613b]">
                  {Math.round((1 - b.price / b.original) * 100)}% off
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1 border-t border-line pt-3 text-[11px] text-muted-foreground">
                <MapPin className="size-3" />
                {b.city}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
