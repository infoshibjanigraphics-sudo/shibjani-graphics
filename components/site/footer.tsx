import Link from 'next/link'
import { Globe, Mail, MapPin } from 'lucide-react'
import { Logo } from './shared'
import { services } from './data'
import { siteContact } from '@/lib/site-config'
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon, YoutubeIcon } from './brand-icons'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Our Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
  { label: 'Highlights', href: '#highlights' },
]

const socials = [
  { label: 'Instagram', icon: InstagramIcon, href: siteContact.instagram },
  { label: 'Facebook', icon: FacebookIcon, href: siteContact.facebook },
  { label: 'LinkedIn', icon: LinkedinIcon, href: siteContact.linkedin },
  { label: 'YouTube', icon: YoutubeIcon, href: siteContact.youtube },
]

const contacts = [
  ...(siteContact.email ? [{ icon: Mail, label: siteContact.email, href: `mailto:${siteContact.email}` }] : []),
  ...(siteContact.whatsapp ? [{ icon: WhatsAppIcon, label: `+${siteContact.whatsapp}`, href: `https://wa.me/${siteContact.whatsapp}` }] : []),
  ...(siteContact.location ? [{ icon: MapPin, label: siteContact.location, href: '' }] : []),
  ...(siteContact.website ? [{ icon: Globe, label: siteContact.website.replace(/^https?:\/\//, ''), href: siteContact.website }] : []),
]

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.25em] text-foreground">{children}</h2>
}

export function Footer() {
  return (
    <footer className="border-t border-primary/30 bg-footer">
      <div className="mx-auto max-w-6xl px-4 pt-16">
        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-5">
            <Logo />
            <p className="font-heading text-sm font-semibold text-accent">Ideas Into Impact.</p>
            <p className="text-[0.95rem] leading-relaxed text-foreground/75">
              Creative design, smart websites, and digital solutions for your business.
            </p>
            {socials.length > 0 && <ul className="flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  {s.href ? (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      title={s.label}
                      className="flex size-9 items-center justify-center rounded-md border border-primary/40 text-foreground/80 transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <s.icon className="size-4" />
                    </a>
                  ) : (
                    <span
                      aria-label={`${s.label} link coming soon`}
                      title={`${s.label} link will be added later`}
                      className="flex size-9 cursor-default items-center justify-center rounded-md border border-primary/40 text-foreground/80"
                    >
                      <s.icon className="size-4" />
                    </span>
                  )}
                </li>
              ))}
            </ul>}
          </div>

          <nav aria-label="Quick links" className="flex flex-col gap-6">
            <ColumnTitle>Quick Links</ColumnTitle>
            <ul className="flex flex-col gap-3.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[0.95rem] text-foreground/75 transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="flex flex-col gap-6">
            <ColumnTitle>Services</ColumnTitle>
            <ul className="flex flex-col gap-3.5">
              {services.map((s) => (
                <li key={s.title}>
                  <Link href="#services" className="text-[0.95rem] text-foreground/75 transition-colors hover:text-accent">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-6">
            <ColumnTitle>Contact</ColumnTitle>
            <ul className="flex flex-col gap-3.5">
              {contacts.length ? contacts.map((c) => (
                <li key={c.label} className="flex items-center gap-3 text-[0.95rem] text-foreground/75">
                  <c.icon className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  {c.href ? <a href={c.href} className="break-all transition-colors hover:text-accent" target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noreferrer' : undefined}>{c.label}</a> : c.label}
                </li>
              )) : <li className="text-sm leading-relaxed text-muted-foreground">Contact details will be published here once configured.</li>}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-primary/25 py-6 text-sm text-foreground/65 md:flex-row">
          <p>{`© ${new Date().getFullYear()} Shibjani Graphics. All rights reserved.`}</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-accent">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-accent">
                {'Terms & Conditions'}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
