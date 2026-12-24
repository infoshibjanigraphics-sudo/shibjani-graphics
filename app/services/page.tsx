import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { Services } from '@/components/site/services'
import { WhyUs } from '@/components/site/why-us'
import { Process } from '@/components/site/process'

export const metadata: Metadata = { title: 'Services | Shibjani Graphics', description: 'Explore graphic design, branding, web development, UI/UX, video editing and digital marketing services.' }

export default function ServicesPage() {
  return <PageShell><Services /><WhyUs /><Process /></PageShell>
}