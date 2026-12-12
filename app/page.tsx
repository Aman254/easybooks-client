import { Hero } from '@/components/home/hero'
import { FeaturedBooks } from '@/components/home/featured-books'
import { WhyFolio } from '@/components/home/why-folio'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { SparkMascot } from '@/components/site/spark-mascot'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-7xl md:border-x md:border-line">
        <Hero />
        <FeaturedBooks />
        <WhyFolio />
      </main>
      <SiteFooter />
      <SparkMascot />
    </>
  )
}
