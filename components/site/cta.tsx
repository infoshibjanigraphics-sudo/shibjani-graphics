import { siteAsset } from '@/lib/site-path'
import Image from 'next/image'
import Link from 'next/link'
import { Badge, PrimaryButton } from './shared'
import { WhatsAppIcon } from './brand-icons'
import { siteContact } from '@/lib/site-config'

export function Cta() {
  return (
    <section id="contact" className="bg-surface/40 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative isolate overflow-hidden rounded-xl border border-primary/40 px-6 py-16 text-center md:py-20">
          <Image src={siteAsset('/images/finalcta-01.jpg')} alt="" fill sizes="1140px" className="-z-20 object-cover opacity-40" />
          <div className="absolute inset-0 -z-10 bg-background/70" aria-hidden="true" />
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-5">
            <Badge>{"Let's build something"}</Badge>
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">Ready to Bring Your Ideas to Life?</h2>
            <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">
              {
                "Tell us about your project and we'll suggest the right package, timeline and next steps. Whether it's a single design or a complete website, it starts with a conversation."
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-3">
              {siteContact.email && <PrimaryButton href={`mailto:${siteContact.email}?subject=${encodeURIComponent('Project enquiry - Shibjani Graphics')}`}>Start a Project</PrimaryButton>}
              {siteContact.whatsapp && (
                <Link
                  href={`https://wa.me/${siteContact.whatsapp}?text=${encodeURIComponent('Hello Shibjani Graphics, I would like to discuss a project.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-secondary/80 px-7 py-3.5 font-heading font-semibold text-foreground transition-colors hover:border-primary/60"
                >
                  <WhatsAppIcon className="size-4" />
                  Chat on WhatsApp
                </Link>
              )}
              {!siteContact.email && !siteContact.whatsapp && (
                <p className="text-sm text-muted-foreground">Contact options will be available as soon as the business details are configured.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
