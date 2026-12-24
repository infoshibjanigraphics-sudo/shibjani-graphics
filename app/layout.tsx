import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Shibjani Graphics | Graphic Design & Web Development Agency',
  description:
    'Creative Design. Smart Websites. Digital Growth. Shibjani Graphics helps businesses, startups and creators with graphic design, websites, UI/UX, video and digital marketing.',
  applicationName: 'Shibjani Graphics',
  keywords: ['graphic design', 'branding', 'web development', 'UI UX design', 'video editing', 'digital marketing', 'India'],
  openGraph: {
    title: 'Shibjani Graphics | Creative Design & Digital Studio',
    description: 'Creative design, smart websites and digital growth for businesses and creators.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shibjani Graphics',
    description: 'Creative design, smart websites and digital growth.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0a10',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
