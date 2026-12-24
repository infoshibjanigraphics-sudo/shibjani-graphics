import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { Pricing } from '@/components/site/pricing'

export const metadata: Metadata = { title: 'Pricing | Shibjani Graphics', description: 'View introductory creative design and website service packages.' }

export default function PricingPage() {
  return <PageShell><Pricing /></PageShell>
}