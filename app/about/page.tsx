import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { About } from '@/components/site/about'
import { WhyUs } from '@/components/site/why-us'
import { Process } from '@/components/site/process'

export const metadata: Metadata = { title: 'About | Shibjani Graphics', description: 'Learn about Shibjani Graphics and our creative approach.' }

export default function AboutPage() {
  return <PageShell><About /><WhyUs /><Process /></PageShell>
}