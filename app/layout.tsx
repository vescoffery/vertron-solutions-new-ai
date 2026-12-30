import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://vertronsolutions.com'),
  title: {
    default: 'Vertron Solutions • Missed-Call Text-Back for Home Service Contractors',
    template: '%s • Vertron Solutions',
  },
  description:
    'Missed-call text-back and lead follow-up automation for HVAC, plumbing, electrical, roofing, general contractor and landscaping businesses in Charlotte, Rock Hill, York and Clover. Done-for-you setup or DIY kits.',
  openGraph: {
    title: 'Vertron Solutions • Missed-Call Text-Back for Home Service Contractors',
    description:
      'Missed-call text-back and lead follow-up automation for home service contractors in the Charlotte area.',
    url: 'https://vertronsolutions.com',
    siteName: 'Vertron Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-[#0B2545] antialiased">
        {children}
      </body>
    </html>
  )
}
