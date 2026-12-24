'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react'
import { Logo } from './shared'
import { services } from './data'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services', dropdown: true },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Our Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="flex h-18 items-center justify-between px-4 md:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map((link) =>
              link.dropdown ? (
                <li key={link.label} className="group relative">
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 text-[0.95rem] font-medium text-foreground/90 transition-colors hover:text-accent"
                  >
                    {link.label}
                    <ChevronDown className="size-4 transition-transform duration-200 group-hover:rotate-180" aria-hidden="true" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="flex flex-col rounded-lg border border-border bg-card p-2 shadow-xl">
                      {services.map((s) => (
                        <li key={s.title}>
                          <Link
                            href="#services"
                            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                          >
                            <s.icon className="size-4 text-accent" aria-hidden="true" />
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-[0.95rem] font-medium transition-colors hover:text-accent ${
                      link.label === 'Home' ? 'text-accent' : 'text-foreground/90'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className="hidden items-center gap-2 rounded-md bg-primary px-5 py-3 font-heading text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            {"Let's Talk"}
          </Link>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background lg:hidden">
          <ul className="flex flex-col px-4 py-4">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 font-medium text-foreground/90 hover:bg-secondary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-heading font-semibold text-primary-foreground"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {"Let's Talk"}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
