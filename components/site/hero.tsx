import { siteAsset } from '@/lib/site-path'
import Image from 'next/image'
import { CodeXml, Film, LayoutPanelLeft, Palette } from 'lucide-react'
import { HeroScene } from './hero-scene'
import { Badge, OutlineButton, PrimaryButton } from './shared'

const pillars = [
  { icon: Palette, label: 'Graphic Design' },
  { icon: CodeXml, label: 'Web Development' },
  { icon: LayoutPanelLeft, label: 'UI/UX Design' },
  { icon: Film, label: 'Video & Marketing' },
]

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-svh items-center overflow-hidden pt-18">
      <Image
        src={siteAsset('/images/hero-main-01.jpg')}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-background/60" aria-hidden="true" />
      <div className="absolute inset-0 -z-10">
        <HeroScene />
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-4 py-24 text-center">
        <Badge className="animate-fade-up text-[0.65rem] tracking-[0.3em]">Welcome to Shibjani Graphics</Badge>
        <h1
          className="animate-fade-up text-balance text-5xl font-extrabold tracking-tight text-foreground md:text-7xl"
          style={{ animationDelay: '0.1s' }}
        >
          Ideas Into <span className="text-accent">Impact.</span>
        </h1>
        <p
          className="animate-fade-up font-heading text-lg font-medium text-accent/90 md:text-xl"
          style={{ animationDelay: '0.2s' }}
        >
          Creative Design. Smart Websites. Digital Growth.
        </p>
        <p
          className="animate-fade-up max-w-3xl text-pretty leading-relaxed text-muted-foreground md:text-lg"
          style={{ animationDelay: '0.3s' }}
        >
          We help businesses, startups, creators, and individuals bring their ideas to life through professional graphic
          design, modern websites, engaging videos, and creative digital solutions. From building a memorable brand
          identity to developing a complete website, we turn your vision into a powerful digital experience.
        </p>
        <div
          className="animate-fade-up flex flex-col items-center gap-4 pt-4 sm:flex-row"
          style={{ animationDelay: '0.4s' }}
        >
          <PrimaryButton href="/services">Explore Our Services</PrimaryButton>
          <OutlineButton href="/portfolio">View Our Work</OutlineButton>
        </div>

        <ul
          className="animate-fade-up mt-10 grid w-full grid-cols-2 gap-6 border-t border-border/70 pt-8 md:grid-cols-4"
          style={{ animationDelay: '0.5s' }}
        >
          {pillars.map((p) => (
            <li key={p.label} className="flex flex-col items-center gap-3 text-sm font-medium text-foreground/80">
              <p.icon className="size-5 text-accent" aria-hidden="true" />
              {p.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
