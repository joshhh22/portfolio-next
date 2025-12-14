import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import CustomCursor from '../components/effects/CustomCursor'
import InertiaScroll from '../components/effects/InertiaScroll'


const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "YourName — Software & Web Engineer",
  description: "Crafting efficient, scalable solutions in software & web.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <CustomCursor />
        <InertiaScroll />

      </body>
    </html>
  )
}
