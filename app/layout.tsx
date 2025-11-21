import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Text to Speech App',
  description: 'Convert text to speech with multiple voice options',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
