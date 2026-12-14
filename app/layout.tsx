import './portfolio.css'
import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'

const homeUrl = 'https://aidanquach.dev/'
const title = 'Aidan Quach | Portfolio'
const description = 'Aidan Quach is a computer science student at the University of Florida. Explore his experience and projects, including WebBench and Quanthacks.'

export const metadata: Metadata = {
  metadataBase: new URL(homeUrl),
  title,
  description,
  alternates: { canonical: homeUrl },
  openGraph: {
    title,
    description,
    url: homeUrl,
    siteName: 'Aidan Quach',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Aidan Quach',
  url: homeUrl,
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('aq-portfolio-theme')==='light'?'light':'dark'}catch(e){}" }} /></head>
      <body className="transcript">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
