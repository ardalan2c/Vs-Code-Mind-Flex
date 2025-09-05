import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'
import { cn } from '@/lib/utils'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mind Flex Therapy - Student Mental Health Platform',
  description: 'Affordable, accessible therapy for Toronto GTA students with insurance coverage guidance and 72-hour guarantee.',
  keywords: 'student therapy, mental health, Toronto, GTA, insurance coverage, therapy booking',
  authors: [{ name: 'Mind Flex Therapy Inc.' }],
  creator: 'Mind Flex Therapy Inc.',
  publisher: 'Mind Flex Therapy Inc.',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://mindflex.ca',
    title: 'Mind Flex Therapy - Student Mental Health Platform',
    description: 'Affordable, accessible therapy for Toronto GTA students',
    siteName: 'Mind Flex Therapy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mind Flex Therapy - Student Mental Health Platform',
    description: 'Affordable, accessible therapy for Toronto GTA students',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={cn(
        inter.className,
        "min-h-screen bg-background font-sans antialiased"
      )}>
        {children}
      </body>
    </html>
  )
}