import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'YUKI',
  description: 'YUKI doesn\'t scream. He doesn\'t chase. He doesn\'t need to move fast because the chart already does.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'YUKI',
    description: 'YUKI doesn\'t scream. He doesn\'t chase. He doesn\'t need to move fast because the chart already does.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YUKI',
    description: 'YUKI doesn\'t scream. He doesn\'t chase. He doesn\'t need to move fast because the chart already does.',
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
