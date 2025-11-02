import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { AuthProvider } from "@/lib/auth-context"
import { RealTimeProvider } from "@/lib/real-time-context"
import { ScheduleUpdateNotification } from "@/components/schedule-update-notification"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "BusHub - Bus Management System",
  description: "Smart bus management system with real-time tracking and booking",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <RealTimeProvider>
          <AuthProvider>
            {children}
            <ScheduleUpdateNotification />
          </AuthProvider>
        </RealTimeProvider>
      </body>
    </html>
  )
}
