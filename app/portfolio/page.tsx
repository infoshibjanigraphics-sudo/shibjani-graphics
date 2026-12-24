import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { Portfolio } from '@/components/site/portfolio'
import { Highlights } from '@/components/site/highlights'

export const metadata: Metadata = { title: 'Portfolio | Shibjani Graphics', description: 'Explore creative design and digital project concepts from Shibjani Graphics.' }

export default function PortfolioPage() {
  return <PageShell><Portfolio /><Highlights /></PageShell>
}