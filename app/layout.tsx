

// "use client"
// import type { Metadata } from 'next'
// import { Inter } from "next/font/google"
// import { GeistSans } from 'geist/font/sans'
// import { GeistMono } from 'geist/font/mono'
// import { TokenProvider } from './context/token-context'
// import './globals.css'

// const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

// export const metadata: Metadata = {
//   title: "ProbeAI",
//   description: "AI-Powered Forensic Analysis",
// }

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang="en" className={`dark ${GeistSans.variable} ${GeistMono.variable}`}>
//       <body className={inter.variable}>
//         {/* This root layout just renders the page content directly */}
//         {children}
//       </body>
//     </html>
//   )
// }

"use client" // Add this because the provider uses state

import type { Metadata } from 'next'
import { Inter } from "next/font/google"
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { TokenProvider } from './context/token-context' // Import the provider
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

// Note: Metadata cannot be exported from a Client Component, 
// so we remove it or handle it differently if needed. For now, we'll remove it.
/*
export const metadata: Metadata = {
  title: "ProbeAI",
  description: "AI-Powered Forensic Analysis",
}
*/

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${GeistSans.variable} ${GeistMono.variable}`}>
      <body className={inter.variable}>
        <TokenProvider> {/* Wrap everything in the TokenProvider */}
          {children}
        </TokenProvider>
      </body>
    </html>
  )
}