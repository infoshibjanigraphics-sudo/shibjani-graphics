import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { OutlineButton, SectionHeading } from './shared'
import { services } from './data'

export function Services() {
  return (
    <section id="services" className="border-b border-border/60 bg-surface/40 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4">
        <SectionHeading
          badge="What we do"
          title="Services Built to Create, Connect and Grow"
          description="Six core service areas covering everything a modern brand needs — from the first logo sketch to a live website and ongoing content."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary/60"
            >
              <div className="relative aspect-[16/7] overflow-hidden">
                <Image
                  src={s.image || '/placeholder.svg'}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <span className="flex size-11 items-center justify-center rounded-md border border-primary/40 bg-chip/70">
                  <s.icon className="size-5 text-accent" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">{s.description}</p>
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-accent"
                  aria-label={`Learn more about ${s.title}`}
                >
                  Learn more
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="flex justify-center">
          <OutlineButton href="#pricing">View All Services</OutlineButton>
        </div>
      </div>
    </section>
  )
}
