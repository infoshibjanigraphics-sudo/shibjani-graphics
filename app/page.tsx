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
      <Header />
      <main>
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
