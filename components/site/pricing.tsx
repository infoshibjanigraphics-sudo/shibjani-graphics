import { Check, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { OutlineButton, PrimaryButton, SectionHeading } from './shared'
import { packages } from './data'

export function Pricing() {
  return (
    <section id="pricing" className="border-b border-border/60 bg-surface/40 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4">
        <SectionHeading
          badge="Pricing preview"
          title="Flexible Packages for Every Creative Need"
          description="Introductory pricing designed for small budgets and growing businesses. Final quotes always depend on your exact project scope."
        />
        <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((p) => (
            <article
              key={p.name}
              className={cn(
                'flex h-full flex-col gap-5 rounded-lg border bg-background p-6',
                p.popular ? 'border-primary shadow-xl shadow-primary/15 lg:-mt-6' : 'border-border',
              )}
            >
              {p.popular && (
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-primary-foreground">
                  <Sparkles className="size-3" aria-hidden="true" />
                  Most Popular
                </span>
              )}
              <div className="flex flex-col gap-1">
                <h3 className="text-[0.95rem] font-semibold">{p.name}</h3>
                <p className="text-xs text-accent">{p.tagline}</p>
              </div>
              <p className="font-heading text-2xl font-bold">{p.price}</p>
              <ul className="flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[0.95rem] leading-snug text-foreground/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">{p.note}</p>
            </article>
          ))}
        </div>
        <div className="flex flex-col items-center gap-6">
          <p className="max-w-2xl text-pretty text-center text-xs leading-relaxed text-muted-foreground">
            All prices are introductory estimates. Domain, hosting, paid plugins, advertising budgets and advanced custom
            functionality are quoted separately.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <PrimaryButton href="#contact" arrow={false}>
              Discuss a Package
            </PrimaryButton>
            <OutlineButton href="#contact">Request a Custom Quote</OutlineButton>
          </div>
        </div>
      </div>
    </section>
  )
}
