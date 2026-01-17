import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CodaDesign - Australian Design Studio',
  description: 'Crafting thoughtful design solutions that blend creativity with functionality. Where Australian aesthetics meet global innovation.',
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
