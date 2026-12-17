import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { HeroArt } from "./hero-art";

export function Hero() {
  const primary =
    "inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#14163a] bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#14163a] transition hover:-translate-y-0.5 active:translate-y-0 active:shadow-none";
  const secondary =
    "inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#14163a] bg-accent px-5 py-2.5 text-sm font-bold text-[#14163a] shadow-[3px_3px_0_#14163a] transition hover:-translate-y-0.5 active:translate-y-0 active:shadow-none";

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border-2 border-ink bg-[#e5edff] shadow-[4px_4px_0_#14163a]">
      <div className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(#7797df_1px,transparent_1px)] [background-size:20px_20px]" />
      <div className="grid items-center gap-2 px-6 py-8 md:grid-cols-[1.15fr_1fr] lg:px-12 lg:py-10">
        <div>
          <span className="inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-ink bg-accent px-3 py-1.5 text-[10px] font-black uppercase tracking-wider">
            <Sparkles className="size-3" /> A new chapter for old books
          </span>
          <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl xl:text-6xl">
            Big dreams.
            <br /> <span className="text-primary">Smaller book bills.</span>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            From your first NCERT to your final semester. Find affordable
            pre-loved books, or pass yours on to someone who needs them.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/books" className={primary}>
              Find books <ArrowRight className="size-4" />
            </Link>
            <Link href="/sell" className={secondary}>
              Sell your books <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold">
            <span className="flex items-center gap-1.5">
              <GraduationCap className="size-4" />
              Made for learners
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4" />
              Across India
            </span>
          </div>
        </div>
        <div className="flex justify-center">
          <HeroArt />
        </div>
      </div>
    </section>
  );
}
