import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Runway View Hotel | โรงแรมหรูวิวสนามบิน",
  description:
    "สัมผัสประสบการณ์การพักผ่อนระดับหรู พร้อมวิวสนามบินที่น่าหลงใหล ในบรรยากาศที่สงบและผ่อนคลาย ณ Runway View Hotel",
  keywords: [
    "โรงแรม",
    "วิวสนามบิน",
    "hotel",
    "airport view",
    "luxury hotel",
    "โรงแรมหรู",
    "กรุงเทพ",
  ],
  openGraph: {
    title: "Runway View Hotel | โรงแรมหรูวิวสนามบิน",
    description:
      "สัมผัสประสบการณ์การพักผ่อนระดับหรู พร้อมวิวสนามบินที่น่าหลงใหล",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#3d3128",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="th">
      <body
        className={`${cormorant.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
