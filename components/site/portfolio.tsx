import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { OutlineButton, SectionHeading } from './shared'
import { projects } from './data'

export function Portfolio() {
  return (
    <section id="portfolio" className="border-b border-border/60 bg-surface/40 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4">
        <SectionHeading
          badge="Featured work"
          title="Creativity in Every Project"
          description="A selection of concept projects showing our design direction and process. Concept work is labelled honestly — real client case studies will replace these as projects complete."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary/60"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={p.image || '/placeholder.svg'}
                  alt={`${p.title} preview`}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full border border-primary/40 bg-background/85 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-accent">
                  Concept
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">{p.category}</span>
                <h3 className="text-base font-semibold">{p.title}</h3>
                <p className="flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">{p.description}</p>
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 pt-1 font-heading text-sm font-semibold text-accent"
                  aria-label={`Discuss a similar project to ${p.title}`}
                >
                  Discuss a Similar Project
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="flex justify-center">
          <OutlineButton href="#contact">Discuss Your Project</OutlineButton>
        </div>
      </div>
    </section>
  )
}
