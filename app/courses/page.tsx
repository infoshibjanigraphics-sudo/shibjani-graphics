import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail, ArrowRight, GraduationCap } from 'lucide-react'
import { PageShell } from '@/components/site/page-shell'
import { Badge, PrimaryButton } from '@/components/site/shared'
import { siteContact } from '@/lib/site-config'

export const metadata: Metadata = { title: 'Courses | Shibjani Graphics', description: 'Ask Shibjani Graphics about upcoming creative and digital learning opportunities.' }

export default function CoursesPage() {
  return (
    <PageShell>
      <section className="border-b border-border/60 py-20 md:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 px-4 text-center">
          <span className="flex size-16 items-center justify-center rounded-2xl border border-primary/40 bg-chip/60"><GraduationCap className="size-8 text-accent" /></span>
          <Badge>Learn and grow</Badge>
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">Courses & Creative Learning</h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Interested in learning graphic design, website creation or other digital skills? Contact us to ask about learning options and upcoming course availability.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <PrimaryButton href={`mailto:${siteContact.email}?subject=${encodeURIComponent('Course enquiry - Shibjani Graphics')}`}>Enquire About Courses</PrimaryButton>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-md border border-border bg-background/60 px-7 py-3.5 font-heading font-semibold text-foreground transition-colors hover:border-primary/60 hover:bg-secondary">Contact Us <ArrowRight className="size-4" /></Link>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><Mail className="size-4" />{siteContact.email}</p>
        </div>
      </section>
    </PageShell>
  )
}