import type { ReactNode } from 'react'
import { Header } from './header'
import { Footer } from './footer'

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-[72px]">{children}</main>
      <Footer />
    </>
  )
}