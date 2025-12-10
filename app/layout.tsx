// import type { Metadata } from 'next'
// import { Geist, Geist_Mono } from 'next/font/google'
// import { Analytics } from '@vercel/analytics/next'
// import { Toaster } from '@/components/ui/toaster'
// import './globals.css'

// const _geist = Geist({ subsets: ["latin"] });
// const _geistMono = Geist_Mono({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: 'ERP System - Manage Products & Invoices',
//   description: 'Complete ERP system for managing products, invoices, and stock',
//   generator: 'v0.app',
// }

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang="en">
//       <body className={`font-sans antialiased`}>
//         {children}
//         <Toaster />
//         <Analytics />
//       </body>
//     </html>
//   )
// }









import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// React-Toastify
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'ERP System - Manage Products & Invoices',
  description: 'Complete ERP system for managing products, invoices, and stock',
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
        {children}

        {/* ✅ React-Toastify Toaster */}
        <ToastContainer
          position="bottom-right"
          theme="light"
          autoClose={3000}
          closeOnClick
          pauseOnHover
        />

        <Analytics />
      </body>
    </html>
  )
}
