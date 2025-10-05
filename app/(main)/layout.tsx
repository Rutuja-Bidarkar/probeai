// import type { Metadata } from 'next'
// import { Inter } from "next/font/google"
// import { GeistSans } from 'geist/font/sans'
// import { GeistMono } from 'geist/font/mono'
// import { Sidebar } from "@/components/layout/sidebar"
// //import { Analytics } from '@vercel/analytics/next'
// import '../globals.css'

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
//         {/* The main layout container */}
//         <div className="flex h-screen w-full overflow-hidden font-sans">
//           <Sidebar />
//           {/* Page content is rendered only here */}
//           <main className="flex-1 overflow-y-auto">{children}</main>
//         </div>
//         {/* <Analytics /> */}
//       </body>
//     </html>
//   )
// }

import { Sidebar } from "@/components/layout/sidebar"
import '../globals.css'

export default function MainAppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen w-full overflow-hidden font-sans">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}