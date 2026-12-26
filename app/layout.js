import { DM_Sans } from "next/font/google"

import Providers from "@/components/Providers"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

import "./globals.css"

const font = DM_Sans({ subsets: ["latin"], variable: "--font-dm" })

export const metadata = {
  title: { default: "ShikShop", template: "%s | ShikShop" },
  description: "Warm, simple everyday finds.",
}

const styles = {
  html: "scroll-smooth",
  body: "font-sans bg-background text-dark dark:bg-dark dark:text-background min-h-screen flex flex-col antialiased",
  main: "flex-1",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" translate="no" className={`${font.variable} ${styles.html}`}>
      <body className={styles.body}>
        <Providers>
          <Navbar />
          <main className={styles.main}>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
