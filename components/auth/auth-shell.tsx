import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { SiteLogo } from "@/components/site/site-logo";

export function AuthShell({
  title,
  description,
  footer,
  children,
}: {
  title: string;
  description: string;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex min-h-dvh max-w-7xl flex-col md:border-x md:border-line">
        {/* Header */}
        <header className="border-b border-line">
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <SiteLogo />

            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary sm:text-sm"
            >
              Back to home
              <ArrowUpRight
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </header>

        {/* Authentication content */}
        <main
          id="main"
          className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16 sm:px-8 sm:py-24"
        >
          <div className="relative w-full max-w-md px-5 py-8 sm:px-8 sm:py-10">
            {/* Decorative intersecting lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none"
            >
              {/* Horizontal lines */}
              <div className="absolute top-0 left-1/2 h-px w-[200vw] -translate-x-1/2 bg-line" />

              <div className="absolute bottom-0 left-1/2 h-px w-[200vw] -translate-x-1/2 bg-line" />

              {/* Vertical lines */}
              <div className="absolute -top-16 -bottom-16 left-0 w-px bg-line sm:-top-24 sm:-bottom-24" />

              <div className="absolute -top-16 -bottom-16 right-0 w-px bg-line sm:-top-24 sm:-bottom-24" />

              {/* Corner intersections */}
              {[
                "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
                "top-0 right-0 translate-x-1/2 -translate-y-1/2",
                "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
                "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
              ].map((position) => (
                <div key={position} className={`absolute size-2.5 ${position}`}>
                  <div className="absolute top-1/2 h-px w-full bg-foreground/30" />

                  <div className="absolute left-1/2 h-full w-px bg-foreground/30" />
                </div>
              ))}
            </div>

            {/* Form content */}
            <div className="relative z-10">
              <div className="text-center">
                <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                  {title}
                </h1>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>

              <div className="mt-8">{children}</div>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                {footer}
              </div>
            </div>
          </div>
        </main>

        {/* Minimal authentication footer */}
        <footer className="border border-line px-4 py-5 text-center">
          <p className="text-xs text-muted-foreground">
            Good books deserve another chapter.
          </p>

          <div className="mt-2 flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <Link
              href="/privacy"
              className="transition-colors hover:text-primary"
            >
              Privacy policy
            </Link>

            <span aria-hidden="true">·</span>

            <Link
              href="/terms"
              className="transition-colors hover:text-primary"
            >
              Terms of service
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
