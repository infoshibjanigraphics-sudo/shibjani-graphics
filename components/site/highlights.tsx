import Image from 'next/image'
import { SectionHeading } from './shared'
import { highlights } from './data'

export function Highlights() {
  return (
    <section id="highlights" className="border-b border-border/60 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4">
        <SectionHeading
          badge="Project highlights"
          title="What We Can Build Together"
          description="We don't publish invented client testimonials. Instead, here's an honest look at the kind of work and outcomes this studio focuses on delivering."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <article
              key={h.title}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface/60 transition-colors hover:border-primary/60"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={h.image || '/placeholder.svg'}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
              </div>
              <div className="flex flex-col gap-3 p-5">
                <h3 className="text-base font-semibold">{h.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{h.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground">
          Real client testimonials will be added here only after they are genuinely received and approved for use.
        </p>
      </div>
    </section>
  )
}
