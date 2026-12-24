import { SectionHeading } from './shared'
import { steps } from './data'

export function Process() {
  return (
    <section id="process" className="border-b border-border/60 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4">
        <SectionHeading
          badge="Our process"
          title="How We Take an Idea to Delivery"
          description="A simple, structured five-step process so you always know what's happening and what comes next."
        />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative flex flex-col gap-4 rounded-lg border border-border bg-surface/60 p-6 transition-colors hover:border-primary/60"
            >
              <span className="absolute right-5 top-4 font-heading text-2xl font-bold text-foreground/10" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex size-11 items-center justify-center rounded-md border border-primary/40 bg-chip/70">
                <s.icon className="size-5 text-accent" aria-hidden="true" />
              </span>
              <h3 className="pt-2 text-base font-semibold">{s.title}</h3>
              <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
