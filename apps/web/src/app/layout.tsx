import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import type * as React from 'react'

import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: { default: 'HP Flashcard', template: '%s · HP Flashcard' },
}

interface RootLayoutProps {
  children: React.ReactNode
}

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en" className={poppins.variable}>
    <body className="min-h-dvh antialiased">{children}</body>
  </html>
)

export default RootLayout
