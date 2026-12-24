'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, MessageCircle, X } from 'lucide-react'
import { Logo } from './shared'

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Courses', href: '/courses' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const navLinkClass = (href: string) =>
    `text-[0.95rem] font-medium transition-colors hover:text-accent ${
      pathname === href ? 'text-accent' : 'text-foreground/90'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="flex h-[72px] items-center justify-between px-4 md:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-8">
            {links.map((link) => (
              <li key={link.label}>
                <Link href={link.href} aria-current={pathname === link.href ? 'page' : undefined} className={navLinkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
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
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className={`block rounded-md px-3 py-3 font-medium hover:bg-secondary ${pathname === link.href ? 'text-accent' : 'text-foreground/90'}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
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