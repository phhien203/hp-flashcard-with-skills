import type { Metadata } from 'next'
import type * as React from 'react'

import './globals.css'

export const metadata: Metadata = {
  title: { default: 'HP Flashcard', template: '%s · HP Flashcard' },
}

interface RootLayoutProps {
  children: React.ReactNode
}

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en">
    <body className="bg-background text-foreground min-h-dvh antialiased">
      {children}
    </body>
  </html>
)

export default RootLayout
