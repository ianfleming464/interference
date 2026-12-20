import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import App from '../App'
import '../styles.css'

export const metadata: Metadata = {
  title: { default: 'Interference', template: '%s · Interference' },
  description: 'A quiet workspace for making your own music alongside Logic Pro.',
}

export const viewport: Viewport = {
  themeColor: '#161615',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body><App>{children}</App></body>
    </html>
  )
}
