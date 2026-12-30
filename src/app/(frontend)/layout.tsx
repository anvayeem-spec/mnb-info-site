import React from 'react'
import type { Metadata } from 'next'
import Script from 'next/script'
import './styles.css'
import { Footer, Header } from '@/components/Editorial'
import { siteDescription, siteOrigin } from '@/data/articles'

const title = 'MNB Info'
const description = siteDescription
const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_ID?.replace(/[^a-zA-Z0-9_-]/g, '') || ''

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: title, template: '%s | MNB Info' },
  description,
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
    apple: '/mnb.svg',
  },
  openGraph: {
    title,
    description,
    siteName: 'MNB Info',
    type: 'website',
    images: ['/editorial/web3.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/editorial/web3.webp'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div id="root" tabIndex={-1}>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </div>
        {googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(googleAnalyticsId)});
`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
