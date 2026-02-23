import "./globals.css"
import type { Metadata } from "next"
import { Urbanist } from "next/font/google"
import { Footer } from "@/components/shared/Footer/Footer"

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: "Alma Pilates",
  description: "Centro de pilates enfocado en bienestar físico y mental",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={urbanist.className}>
        <main className="min-h-screen flex flex-col">
          {children}
          <Footer />
        </main>
      </body>
    </html>
  )
}