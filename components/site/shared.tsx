import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-primary/40 bg-chip/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent',
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
      {children}
    </span>
  )
}

export function SectionHeading({
  badge,
  title,
  description,
}: {
  badge: string
  title: string
  description: string
}) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
      <Badge>{badge}</Badge>
      <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-[2.5rem] lg:leading-tight">
        {title}
      </h2>
      <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">{description}</p>
    </div>
  )
}

export function PrimaryButton({
  href,
  children,
  arrow = true,
  className,
}: {
  href: string
  children: React.ReactNode
  arrow?: boolean
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-3.5 font-heading font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-primary/90',
        className,
      )}
    >
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
    </Link>
  )
}

export function OutlineButton({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background/60 px-7 py-3.5 font-heading font-semibold text-foreground transition-colors hover:border-primary/60 hover:bg-secondary',
        className,
      )}
    >
      {children}
    </Link>
  )
}

export function Logo() {
  return (
    <Link href="#home" className="flex items-center gap-3" aria-label="Shibjani Graphics home">
      <span className="flex size-10 items-center justify-center rounded-lg border border-accent/50 bg-primary font-heading text-sm font-bold text-primary-foreground shadow-md shadow-primary/30">
        SG
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-sm font-bold tracking-[0.2em] text-foreground">SHIBJANI</span>
        <span className="font-heading text-[0.6rem] font-semibold tracking-[0.35em] text-accent">GRAPHICS</span>
      </span>
    </Link>
  )
}
