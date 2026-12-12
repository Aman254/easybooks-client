import {
  Sparkles,
  BookOpen,
  LibraryBig,
  Compass,
  type LucideIcon,
} from 'lucide-react'

const reasons: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Sparkles,
    title: 'Picked just for you',
    body: 'Discover books that match your interests, reading habits and favorite genres with personalized recommendations that evolve with you.',
  },
  {
    icon: BookOpen,
    title: 'Read before you buy',
    body: 'Explore free book samples, dive into the opening chapters and find stories you genuinely connect with before making a purchase.',
  },
  {
    icon: Compass,
    title: 'Never run out of stories',
    body: 'From trending titles and hidden gems to manga, fiction and timeless classics, discover something new every time you visit.',
  },
  {
    icon: LibraryBig,
    title: 'Build your own bookshelf',
    body: 'Turn your favorite discoveries into a personal collection. Order physical books and bring the stories you love home.',
  },
]

export function WhyEasyBooks() {
  return (
    <section
      id="why-easybooks"
      aria-labelledby="why-heading"
      className="scroll-mt-16 border-t border-line"
    >
      <div className="px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <p className="text-xs font-bold tracking-widest text-primary uppercase">
          The EasyBooks Experience
        </p>

        <h2
          id="why-heading"
          className="mt-2 max-w-2xl text-2xl font-black tracking-tight sm:text-3xl"
        >
          More than a bookstore.
          <span className="block text-primary">
            A world of stories, made for you.
          </span>
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Discover your next obsession, explore new worlds and make
          every reading adventure your own.
        </p>
      </div>

      <ul className="grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ icon: Icon, title, body }) => (
          <li
            key={title}
            className="group flex flex-col gap-4 bg-card p-5 transition-colors duration-300 hover:bg-accent/10 sm:p-6"
          >
            <span className="flex size-12 items-center justify-center rounded-xl border border-ink bg-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
              <Icon aria-hidden="true" className="size-5 text-ink" />
            </span>

            <h3 className="text-base font-bold tracking-tight">
              {title}
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}