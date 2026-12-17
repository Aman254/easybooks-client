"use client";

import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/home/hero/hero";
import FindYourSyllabus from "@/components/home/fing-your-syllabus";
import BookListingsGrid from "@/components/home/book-listings-grid";
import HomeCta1 from "@/components/home/home-cta-1";
import HomeCta2 from "@/components/home/home-cta-2";
import Publishers from "@/components/home/publishers";
import { SiteFooter } from "@/components/site/site-footer";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main
        id="main"
        className="mx-auto max-w-7xl md:border-x md:border-line space-y-10 px-4 py-5 sm:space-y-14 lg:px-8 lg:py-8"
      >
        <Hero />

        <FindYourSyllabus />

        <BookListingsGrid />

        <HomeCta1 />

        <Publishers />

        <HomeCta2 />
      </main>

      <SiteFooter />
    </div>
  );
}
