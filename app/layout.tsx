import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Rahul Chavali",
  description: "Rahul Chavali is a forward deployed engineer at Ciridae, shipping agents that drive business value.",
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }] },
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
