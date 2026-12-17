import { ArrowRight, Camera, HandCoins, IndianRupee } from "lucide-react";
import Link from "next/link";

export default function HomeCta2() {
  const primary =
    "inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#14163a] bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#14163a] transition hover:-translate-y-0.5 active:translate-y-0 active:shadow-none";

  return (
    <section className="relative overflow-hidden rounded-3xl border-2 border-ink bg-accent p-6 shadow-[4px_4px_0_#14163a] sm:p-9">
      <div className="grid gap-7 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs font-black uppercase tracking-widest">
            Your bookshelf has value
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Done with the semester?
            <br />
            Don&apos;t let your books collect dust.
          </h2>
          <p className="mt-3 max-w-md text-sm text-ink/75">
            Give your old textbooks a new home and make some money along the
            way.
          </p>
          <Link href="/sell" className={`${primary} mt-6`}>
            List a book <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: Camera, title: "Snap it", desc: "Add book photos" },
            {
              icon: IndianRupee,
              title: "Price it",
              desc: "Set your price",
            },
            {
              icon: HandCoins,
              title: "Sell it",
              desc: "Connect with buyers",
            },
          ].map((s, i) => (
            <div
              key={s.title}
              className="rounded-2xl border-2 border-ink bg-card p-3 shadow-[2px_2px_0_#14163a] sm:p-4"
            >
              <span className="text-xs font-black text-primary">0{i + 1}</span>
              <s.icon className="my-4 size-7" />
              <h3 className="text-sm font-black">{s.title}</h3>
              <p className="mt-1 text-[10px] text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
