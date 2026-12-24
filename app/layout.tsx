import { siteAsset } from '@/lib/site-path'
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
  title: {
    default: 'Shibjani Graphics | Creative Design & Digital Studio',
    template: '%s | Shibjani Graphics',
  },
  description:
    'Shibjani Graphics helps businesses, startups and creators with graphic design, branding, responsive websites, UI/UX design, video editing and digital content.',
  applicationName: 'Shibjani Graphics',
  keywords: [
    'Shibjani Graphics',
    'graphic design',
    'logo design',
    'brand identity',
    'web development',
    'UI UX design',
    'video editing',
    'social media design',
    'digital creative studio',
    'India',
  ],
  category: 'design',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: siteAsset('/icon.svg'),
    shortcut: siteAsset('/icon-light-32x32.png'),
    apple: siteAsset('/apple-icon.png'),
  },
  openGraph: {
    title: 'Shibjani Graphics | Creative Design & Digital Studio',
    description: 'Creative design, smart websites and digital solutions for businesses and creators.',
    siteName: 'Shibjani Graphics',
    type: 'website',
    images: [{ url: siteAsset('/images/hero-main-01.jpg'), width: 1600, height: 900, alt: 'Shibjani Graphics creative studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shibjani Graphics',
    description: 'Creative design, smart websites and digital solutions.',
    images: [siteAsset('/images/hero-main-01.jpg')],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0a10',
  width: 'device-width',
  initialScale: 1,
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
