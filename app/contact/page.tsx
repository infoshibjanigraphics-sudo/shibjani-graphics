import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { Cta } from '@/components/site/cta'

export const metadata: Metadata = { title: 'Contact | Shibjani Graphics', description: 'Contact Shibjani Graphics about your design or digital project.' }

export default function ContactPage() {
  return <PageShell><Cta /></PageShell>
}