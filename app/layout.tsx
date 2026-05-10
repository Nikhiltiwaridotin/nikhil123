import type { Metadata } from "next"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Toast } from "@/components/Toast"
import "@/styles/globals.css"

export const metadata: Metadata = {
  title: "SchoolStore - Lucknow's Fastest School Book Delivery",
  description: "Get complete school book sets delivered within 2 days. Premium books, stationery, and bundles for schools in Lucknow.",
  keywords: "school books, stationery, bundles, Lucknow, books delivery",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <Header />
        <main className="min-h-screen pt-32">
          {children}
        </main>
        <Footer />
        <Toast />
      </body>
    </html>
  )
}
