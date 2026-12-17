import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const publishers = [
  {
    name: "NCERT",
    logo: "/publishers/ncert.png",
  },
  {
    name: "Pearson",
    logo: "/publishers/pearson.jpg",
  },
  {
    name: "Arihant",
    logo: "/publishers/arihant.svg",
  },
  {
    name: "Oswaal",
    logo: "/publishers/oswall.jpg",
  },
  {
    name: "S. Chand",
    logo: "/publishers/schand.webp",
  },
  {
    name: "McGraw Hill",
    logo: "/publishers/mcgh.svg",
  },
  {
    name: "MTG",
    logo: "/publishers/mtg.png",
  },
  {
    name: "Disha",
    logo: "/publishers/disha.avif",
  },
];

export default function Publishers() {
  return (
    <section className="border-t border-line pt-8">
      {/* Section header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Familiar names
          </p>

          <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
            Publishers you know.
          </h2>

          <p className="mt-1.5 text-sm text-muted-foreground">
            Explore textbooks and preparation material from your favourite
            publishers.
          </p>
        </div>

        <Link
          href="/books"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:underline"
        >
          Explore books
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      {/* Publisher grid */}
      <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-card sm:grid-cols-4 lg:grid-cols-8">
        {publishers.map((publisher) => (
          <Link
            key={publisher.name}
            href={{
              pathname: "/books",
              query: {
                publisher: publisher.name,
              },
            }}
            className="group relative flex min-w-0 flex-col items-center justify-center gap-3 border-b border-r border-line px-4 py-6 transition-colors hover:bg-secondary"
          >
            <ArrowUpRight className="absolute right-2.5 top-2.5 size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />

            {/* Publisher logo */}
            <div className="relative h-12 w-full max-w-24">
              <Image
                src={publisher.logo}
                alt={`${publisher.name} logo`}
                fill
                sizes="96px"
                className="object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </div>

            {/* Publisher name */}
            <span className="text-center text-xs font-semibold text-muted-foreground transition-colors group-hover:text-primary">
              {publisher.name}
            </span>
          </Link>
        ))}
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Discover pre-loved books from popular academic publishers.
      </p>
    </section>
  );
}
