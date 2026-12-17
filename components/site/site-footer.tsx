import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Heart,
  //   Instagram,
  //   Linkedin,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { SiteLogo } from "@/components/site/site-logo";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Browse all books", href: "/books" },
      {
        label: "School & NCERT",
        href: "/books?category=school",
      },
      {
        label: "JEE & IIT",
        href: "/books?category=jee",
      },
      {
        label: "NEET & Medical",
        href: "/books?category=neet",
      },
      {
        label: "College & University",
        href: "/books?category=college",
      },
      {
        label: "Government exams",
        href: "/books?category=government",
      },
    ],
  },
  {
    title: "Marketplace",
    links: [
      { label: "Sell a book", href: "/sell" },
      { label: "How it works", href: "/how-it-works" },
      { label: "My listings", href: "/account/listings" },
      { label: "Saved books", href: "/account/saved" },
      { label: "My orders", href: "/account/orders" },
    ],
  },
  {
    title: "EasyBooks",
    links: [
      { label: "About us", href: "/about" },
      { label: "Help centre", href: "/help" },
      { label: "Buying & selling safely", href: "/safety" },
      { label: "Contact us", href: "/contact" },
      { label: "Frequently asked questions", href: "/faq" },
    ],
  },
];

const highlights = [
  {
    icon: GraduationCap,
    title: "Built for learners",
    description: "From school to university and beyond.",
  },
  {
    icon: BookOpen,
    title: "Books deserve another chapter",
    description: "Read more. Spend less. Reuse.",
  },
  {
    icon: ShieldCheck,
    title: "Community-first marketplace",
    description: "Buy and sell with confidence.",
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-card text-foreground">
      <div className="mx-auto max-w-7xl md:border-x md:border-line">
        {/* Marketplace highlights */}
        <div className="grid divide-y divide-line border-b border-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-3 px-5 py-6 lg:px-8"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/5 text-primary">
                <item.icon className="size-5" strokeWidth={1.8} />
              </div>

              <div>
                <h3 className="text-xs font-bold">{item.title}</h3>

                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Main footer */}
        <div className="grid gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-8 lg:px-8">
          {/* Brand */}
          <div>
            <SiteLogo className="-ml-2" />

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              An affordable book marketplace for curious minds, ambitious
              students and everyone who believes good books deserve another
              chapter.
            </p>

            <Link
              href="/sell"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-line bg-accent px-4 py-2.5 text-xs font-bold text-accent-foreground transition hover:bg-accent/80"
            >
              Give your books a new home
              <ArrowRight className="size-3.5" />
            </Link>

            {/* Social links — replace with official URLs */}
            <div className="mt-6 flex items-center gap-2">
              {[
                // {
                //   icon: Instagram,
                //   label: "Instagram",
                //   href: "#",
                // },
                // {
                //   icon: Linkedin,
                //   label: "LinkedIn",
                //   href: "#",
                // },
                {
                  icon: Mail,
                  label: "Contact EasyBooks",
                  href: "/contact",
                },
              ].map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-lg border border-line text-muted-foreground transition hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                >
                  <social.icon className="size-4" strokeWidth={1.8} />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation groups */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-bold tracking-tight">
                {group.title}
              </h3>

              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-xs leading-relaxed text-muted-foreground transition hover:text-primary"
                    >
                      {link.label}

                      <ArrowUpRight className="size-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Brand message */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line bg-secondary/50 px-5 py-5 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex size-9 shrink-0 -rotate-6 items-center justify-center rounded-lg border border-ink bg-accent text-accent-foreground">
              <BookOpen className="size-4" />
            </div>

            <div>
              <p className="text-sm font-bold">
                Big dreams. Smaller book bills.
              </p>

              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Making education a little more affordable.
              </p>
            </div>
          </div>

          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            Made with
            <Heart className="size-3.5 fill-primary text-primary" />
            for learners across India.
          </span>
        </div>

        {/* Legal and copyright */}
        <div className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p className="text-[11px] text-muted-foreground">
            &copy; 2026 EasyBooks. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy"
              className="text-[11px] text-muted-foreground transition hover:text-primary"
            >
              Privacy policy
            </Link>

            <Link
              href="/terms"
              className="text-[11px] text-muted-foreground transition hover:text-primary"
            >
              Terms of service
            </Link>

            <Link
              href="/community-guidelines"
              className="text-[11px] text-muted-foreground transition hover:text-primary"
            >
              Community guidelines
            </Link>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-medium text-muted-foreground">
            <span aria-hidden="true" className="text-base">
              🇮🇳
            </span>
            India · English
          </div>
        </div>
      </div>
    </footer>
  );
}
