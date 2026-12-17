import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Compass,
  Headphones,
  Highlighter,
  Library,
  LockKeyhole,
  Moon,
  NotebookPen,
  Sparkles,
  Swords,
  Target,
  Timer,
  Trophy,
} from "lucide-react";

const learningTools = [
  { icon: NotebookPen, label: "Smart notes" },
  { icon: Highlighter, label: "Highlights" },
  { icon: Brain, label: "Flashcards" },
  { icon: Sparkles, label: "AI assistant" },
];

const readingTools = [
  { icon: Headphones, label: "Ambient sounds" },
  { icon: Moon, label: "Reading themes" },
  { icon: Timer, label: "Focus sessions" },
];

function ComingSoon({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ${className}`}
    >
      <LockKeyhole aria-hidden="true" className="size-3" />
      Coming soon
    </span>
  );
}

export function ReadingExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-line"
    >
      {/* Section heading */}
      <div className="flex flex-col gap-4 px-4 py-8 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-10">
        <div>
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Not just another bookstore
          </p>

          <h2
            id="experience-heading"
            className="mt-2 text-2xl font-black tracking-tight sm:text-3xl"
          >
            A little more than <span className="text-primary">reading.</span>
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Explore new worlds, challenge yourself and make every page an
            experience worth remembering.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-ink bg-accent px-3 py-1.5 text-xs font-bold text-ink">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Built for curious minds
        </span>
      </div>

      {/* Experience bento grid */}
      <div className="grid grid-cols-1 gap-4 px-4 pb-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Personalized discovery */}
        <article className="group relative flex min-h-64 flex-col justify-between overflow-hidden rounded-2xl border-2 border-ink bg-primary p-6 text-primary-foreground sm:col-span-2 lg:col-span-7">
          {/* Decorative orbit */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-20 size-80 rounded-full border-[35px] border-white/5"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -bottom-12 size-64 rounded-full border border-dashed border-white/30"
          />

          <div className="relative z-10 max-w-sm">
            <span className="flex size-11 items-center justify-center rounded-xl border border-ink bg-accent text-ink">
              <Compass aria-hidden="true" className="size-5" />
            </span>

            <h3 className="mt-5 text-2xl font-black tracking-tight sm:text-3xl">
              Find your next
              <br />
              obsession.
            </h3>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-primary-foreground/80">
              Explore unfamiliar worlds, discover hidden gems and find stories
              worth getting lost in.
            </p>

            <Link
              href="/books"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold hover:underline"
            >
              Start exploring
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Floating book illustration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 bottom-8 hidden sm:block"
          >
            <div className="relative flex size-36 items-center justify-center rounded-full border border-dashed border-white/40">
              <div className="flex size-24 rotate-[-12deg] items-center justify-center rounded-2xl border-2 border-ink bg-accent text-ink shadow-[5px_5px_0_0_var(--ink)] transition-transform duration-500 motion-safe:group-hover:rotate-0">
                <BookOpen className="size-12 stroke-[1.5]" />
              </div>

              <Sparkles className="absolute -top-2 right-0 size-7 text-accent" />

              <span className="absolute -bottom-2 -left-2 size-5 rounded-full border-2 border-ink bg-white" />

              <span className="absolute top-3 -left-3 size-3 rounded-full bg-accent" />
            </div>
          </div>
        </article>

        {/* Reading quests */}
        <article className="relative overflow-hidden rounded-2xl border-2 border-ink bg-accent p-6 text-ink lg:col-span-5">
          <Trophy
            aria-hidden="true"
            className="absolute -right-5 -top-5 size-36 opacity-5"
          />

          <div className="relative">
            <div className="flex items-start justify-between gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl border border-ink bg-card">
                <Swords aria-hidden="true" className="size-5" />
              </span>

              <ComingSoon className="border-ink/30 bg-card" />
            </div>

            <h3 className="mt-5 text-xl font-black tracking-tight">
              Every page is a quest.
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Build a reading habit, complete little challenges and celebrate
              your progress.
            </p>

            {/* Illustrative quest preview */}
            <div className="mt-5 rounded-xl border border-ink bg-card p-3 shadow-[2px_2px_0_0_var(--ink)]">
              <div className="flex items-center gap-2">
                <Target aria-hidden="true" className="size-4 text-primary" />

                <span className="text-xs font-bold">Daily quest</span>

                <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-[10px] font-black">
                  +50 XP
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold">Read for 15 minutes</span>

                <span className="text-muted-foreground">10/15 min</span>
              </div>

              <div
                role="progressbar"
                aria-label="Example daily reading quest"
                aria-valuemin={0}
                aria-valuemax={15}
                aria-valuenow={10}
                className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"
              >
                <div className="h-full w-2/3 rounded-full bg-primary" />
              </div>
            </div>

            <p className="mt-2 text-[10px] font-medium text-ink/60">
              A sneak peek at reading quests
            </p>
          </div>
        </article>

        {/* Immersive reading */}
        <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-ink bg-ink p-6 text-white lg:col-span-5">
          <Moon
            aria-hidden="true"
            className="absolute -right-5 -bottom-8 size-48 text-white/5"
          />

          <div className="relative">
            <div className="flex items-start justify-between gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-ink">
                <Headphones aria-hidden="true" className="size-5" />
              </span>

              <ComingSoon className="border-white/20 bg-white/10 text-white" />
            </div>

            <h3 className="mt-5 text-xl font-black tracking-tight">
              Get lost in a story.
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70">
              Leave the noise behind. Create your own little corner of the
              world, one chapter at a time.
            </p>
          </div>

          <div className="relative mt-6 flex flex-wrap gap-2">
            {readingTools.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-semibold"
              >
                <Icon aria-hidden="true" className="size-3.5 text-accent" />

                {label}
              </span>
            ))}
          </div>
        </article>

        {/* Learning tools */}
        <article className="relative overflow-hidden rounded-2xl border border-line bg-card p-6 lg:col-span-7">
          <div className="flex items-start justify-between gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-secondary text-primary">
              <Brain aria-hidden="true" className="size-5" />
            </span>

            <ComingSoon className="border-line bg-secondary text-muted-foreground" />
          </div>

          <h3 className="mt-5 text-xl font-black tracking-tight">
            Feed your curiosity.
          </h3>

          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Go beyond the words. Capture ideas, explore concepts and turn what
            you read into knowledge that stays.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {learningTools.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 rounded-xl border border-line bg-background px-2 py-4 text-center"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Icon aria-hidden="true" className="size-4" />
                </span>

                <span className="text-xs font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </article>

        {/* Personal library */}
        <article className="group relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border border-line bg-secondary p-6 sm:col-span-2 sm:flex-row sm:items-center lg:col-span-12">
          <div className="relative z-10">
            <span className="flex size-11 items-center justify-center rounded-xl border border-ink bg-card text-primary">
              <Library aria-hidden="true" className="size-5" />
            </span>

            <h3 className="mt-4 text-xl font-black tracking-tight sm:text-2xl">
              Make it your world.
            </h3>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Start your reading journey and build a collection of stories,
              ideas and worlds that feel uniquely yours.
            </p>

            <Link
              href="/signup"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
            >
              Start your journey
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          {/* Decorative bookshelf */}
          <div
            aria-hidden="true"
            className="hidden shrink-0 items-end gap-2 px-6 sm:flex lg:pr-16"
          >
            <div className="h-24 w-9 rotate-[-8deg] rounded-md border-2 border-ink bg-primary p-2 shadow-[2px_2px_0_0_var(--ink)] transition-transform motion-safe:group-hover:rotate-0">
              <div className="h-1 rounded-full bg-white/70" />
              <div className="mt-2 h-1 rounded-full bg-white/40" />
            </div>

            <div className="h-32 w-10 rounded-md border-2 border-ink bg-accent p-2 shadow-[2px_2px_0_0_var(--ink)]">
              <div className="h-1 rounded-full bg-ink/60" />
              <div className="mt-2 h-1 rounded-full bg-ink/30" />
              <Sparkles className="mx-auto mt-5 size-5" />
            </div>

            <div className="h-28 w-8 rounded-md border-2 border-ink bg-card p-2 shadow-[2px_2px_0_0_var(--ink)]">
              <div className="h-1 rounded-full bg-primary" />
              <div className="mt-2 h-1 rounded-full bg-primary/40" />
            </div>

            <div className="h-36 w-11 rotate-6 rounded-md border-2 border-ink bg-ink p-2 text-white shadow-[2px_2px_0_0_var(--ink)] transition-transform motion-safe:group-hover:rotate-0">
              <div className="h-1 rounded-full bg-white/70" />
              <BookOpen className="mx-auto mt-8 size-5" />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
