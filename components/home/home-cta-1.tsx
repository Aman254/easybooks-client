import { ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function HomeCta1() {
  const primary =
    "inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#14163a] bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#14163a] transition hover:-translate-y-0.5 active:translate-y-0 active:shadow-none";

  return (
    <section className="grid overflow-hidden rounded-3xl border-2 border-ink bg-card lg:grid-cols-[.8fr_1.2fr]">
      <div className="relative overflow-hidden bg-primary p-7 text-white lg:p-9">
        <GraduationCap className="absolute -bottom-12 -right-8 size-64 rotate-12 opacity-10" />
        <span className="text-xs font-bold uppercase tracking-widest text-accent">
          Campus connect
        </span>
        <h2 className="relative mt-3 text-3xl font-black">
          Same syllabus.
          <br />
          Different student.
        </h2>
        <p className="relative mt-4 max-w-sm text-sm leading-relaxed text-white/80">
          Looking for books from your university or course? Narrow down your
          search with academic filters. College discovery is completely
          optional.
        </p>
      </div>
      <div className="flex flex-col justify-center gap-4 p-6 lg:p-8">
        <h3 className="text-xl font-black">
          Find books for your next semester.
        </h3>
        <p className="text-sm text-muted-foreground">
          Explore academic books by course, institution and semester in the
          marketplace.
        </p>
        <div>
          <Link href="/books" className={primary}>
            Explore academic books <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
