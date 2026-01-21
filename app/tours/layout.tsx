import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Rajasthan Tours - Explore All Destinations",
  description:
    "Browse our complete collection of Rajasthan tours including Jaipur, Udaipur, Jodhpur, Pushkar, and more. Book your perfect adventure today.",
}

export default function ToursLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
