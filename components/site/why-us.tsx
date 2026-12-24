import { SectionHeading } from './shared'
import { reasons } from './data'

export function WhyUs() {
  return (
    <section id="why" className="border-b border-border/60 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4">
        <SectionHeading
          badge="Why choose us"
          title="Why Creators and Small Businesses Work With Us"
          description="A personal, transparent approach to creative work — no jargon, no hidden extras, just clear deliverables."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <article
              key={r.title}
              className="flex flex-col gap-4 rounded-lg border border-border bg-surface/60 p-6 transition-colors hover:border-primary/60"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-chip/80">
                <r.icon className="size-5 text-accent" aria-hidden="true" />
              </span>
              <h3 className="pt-2 text-base font-semibold">{r.title}</h3>
              <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{r.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
