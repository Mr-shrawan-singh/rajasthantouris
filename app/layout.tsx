import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "600", "700", "900"] })
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })

export const metadata: Metadata = {
  title: "Rajasthan Tours - Explore the Golden Land of Kings",
  description:
    "Discover the magic of Rajasthan. Book guided tours, palace visits, desert safaris, and cultural experiences. WhatsApp or call us today for exclusive packages.",
  keywords: "Rajasthan tours, desert safari, palace tours, Jaipur, Udaipur, Jodhpur, cultural tours, travel packages",
  robots: "index, follow",
  openGraph: {
    title: "Rajasthan Tours - Explore the Golden Land of Kings",
    description: "Book unforgettable Rajasthan tour packages with experienced guides",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#C9903E" />
      </head>
      <body className={`${playfair.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
