import {
  ArrowUpRight,
  Atom,
  BriefcaseBusiness,
  Calculator,
  Landmark,
  Laptop,
  LibraryBig,
  School,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";

export default function FindYourSyllabus() {
  const categories = [
    {
      name: "School & NCERT",
      detail: "Class 1–12 · CBSE & more",
      icon: School,
      color: "bg-[#e1eaff] text-[#2148a6]",
    },
    {
      name: "JEE & IIT",
      detail: "Physics, chemistry, maths",
      icon: Atom,
      color: "bg-[#fff0b3] text-[#73520b]",
    },
    {
      name: "NEET & Medical",
      detail: "Biology & medical entrance",
      icon: Stethoscope,
      color: "bg-[#d9f2e7] text-[#175d48]",
    },
    {
      name: "Engineering",
      detail: "B.Tech · BE · Diploma",
      icon: Laptop,
      color: "bg-[#e9e2ff] text-[#55349a]",
    },
    {
      name: "MBA & Management",
      detail: "CAT · MBA · BBA",
      icon: BriefcaseBusiness,
      color: "bg-[#ffe3d5] text-[#913f22]",
    },
    {
      name: "UPSC & Govt. Exams",
      detail: "Civil services · SSC · Banking",
      icon: Landmark,
      color: "bg-[#dcecf5] text-[#23566f]",
    },
    {
      name: "Commerce & CA",
      detail: "Accounts · Economics · CA",
      icon: Calculator,
      color: "bg-[#f8e0ee] text-[#8b3764]",
    },
    {
      name: "Novels & More",
      detail: "Fiction · Non-fiction",
      icon: LibraryBig,
      color: "bg-[#e8ebf3] text-[#343b61]",
    },
  ];
  return (
    <section className="border-t border-line/70 pt-8">
      <div className="mb-5">
        <p className="text-xs font-black uppercase tracking-widest text-primary">
          Find your syllabus
        </p>
        <h2 className="mt-1 text-2xl font-black sm:text-3xl">
          What are you studying?
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          From school days to competitive exams and beyond.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {categories.map((c) => (
          <Link
            key={c.name}
            href={{ pathname: "/books", query: { category: c.name } }}
            className={`group relative min-h-32 overflow-hidden rounded-2xl border border-ink/15 p-4 text-left transition hover:-translate-y-1 hover:shadow-[3px_3px_0_#14163a] ${c.color}`}
          >
            <c.icon className="mb-4 size-7" />
            <ArrowUpRight className="absolute right-3 top-3 size-4 opacity-60" />
            <c.icon className="absolute -bottom-5 -right-4 size-28 rotate-12 opacity-[.07]" />
            <h3 className="relative text-sm font-black sm:text-base">
              {c.name}
            </h3>
            <p className="relative mt-1 text-[11px] opacity-80">{c.detail}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
