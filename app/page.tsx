import { Header } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { About } from '@/components/site/about'
import { Services } from '@/components/site/services'
import { WhyUs } from '@/components/site/why-us'
import { Portfolio } from '@/components/site/portfolio'
import { Process } from '@/components/site/process'
import { Pricing } from '@/components/site/pricing'
import { Highlights } from '@/components/site/highlights'
import { Cta } from '@/components/site/cta'
import { Footer } from '@/components/site/footer'

export default function Page() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Portfolio />
        <Process />
        <Pricing />
        <Highlights />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
