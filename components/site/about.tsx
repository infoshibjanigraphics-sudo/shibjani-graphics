import Image from 'next/image'
import { Check } from 'lucide-react'
import { Badge, OutlineButton, PrimaryButton } from './shared'

const points = [
  'One creative partner for design, web, video and marketing',
  'Clear scope and deliverables agreed before work begins',
  'Solutions for startups, small businesses and creators',
  'A collaborative review process with agreed revisions',
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-border/60 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 lg:grid-cols-2 lg:gap-16">
        <div className="relative pb-8">
          <div className="relative aspect-[7/6] overflow-hidden rounded-lg border border-border">
            <Image
              src="/images/intro-studio-01.jpg"
              alt="Creative studio workspace with a laptop and ambient lighting"
              fill
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-4 flex flex-col gap-1 rounded-lg border border-border bg-card/95 px-5 py-4 backdrop-blur">
            <span className="font-heading text-lg font-bold text-accent">Ideas Into Impact.</span>
            <span className="text-xs text-muted-foreground">Design, web & digital under one roof</span>
          </div>
        </div>

        <div className="flex flex-col items-start gap-6">
          <Badge>Who we are</Badge>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.5rem] lg:leading-tight">
            Your Creative Partner for Digital Success
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">
            Shibjani Graphics is a creative design and digital solutions studio helping startups, small businesses,
            entrepreneurs, creators and professionals build a memorable visual identity and a confident online
            presence. From the first creative idea to a polished digital experience, we focus on thoughtful design,
            clear communication and practical solutions.
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-x-8">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-foreground/85">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-chip">
                  <Check className="size-3 text-accent" aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4 pt-4">
            <PrimaryButton href="#services">Explore Services</PrimaryButton>
            <OutlineButton href="#pricing">See Packages</OutlineButton>
          </div>
        </div>
      </div>
    </section>
  )
}
