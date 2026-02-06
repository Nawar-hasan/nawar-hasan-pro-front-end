import React from "react"
import type { Metadata } from 'next'
import './globals.css'
import { LanguageProvider } from '@/lib/language-context'
import { CartProvider } from '@/lib/cart-context'

export const metadata: Metadata = {
  title: 'NAWAR_HASAN PRO - Premium Digital Marketplace',
  description: 'Premium digital marketplace for digital books, source codes, ready-made applications, and profit-generating projects',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <LanguageProvider>
          <CartProvider>
            {/* Plasma animated background */}
            <div className="plasma-bg" />
            <div className="relative z-10">{children}</div>
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
