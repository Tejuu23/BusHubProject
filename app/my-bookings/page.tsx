"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Bus, Calendar, Ticket, X } from "lucide-react"
import Link from "next/link"

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([
    {
      id: "1",
      route: "City Center → Airport",
      date: "2025-10-29",
      time: "08:00",
      seat: "A-12",
      fare: 250,
      status: "confirmed",
      busNumber: "BUS-001",
    },
    {
      id: "2",
      route: "Downtown → University",
      date: "2025-10-30",
      time: "14:00",
      seat: "B-05",
      fare: 150,
      status: "confirmed",
      busNumber: "BUS-002",
    },
    {
      id: "3",
      route: "Railway Station → Bus Terminal",
      date: "2025-10-25",
      time: "10:30",
      seat: "C-08",
      fare: 100,
      status: "completed",
      busNumber: "BUS-001",
    },
  ])

  const cancelBooking = (id: string) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b)))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white border-b border-teal-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <Bus className="w-8 h-8 text-teal-600" />
            <h1 className="text-2xl font-bold text-teal-900">BusHub</h1>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-teal-900 mb-8">My Bookings</h2>

        <div className="grid gap-6">
          {bookings.map((booking) => (
            <Card key={booking.id} className="p-6 border-teal-200 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-teal-900 mb-3">{booking.route}</h3>
                  <div className="grid md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-teal-700">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {booking.date} at {booking.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-teal-700">
                      <Ticket className="w-4 h-4" />
                      <span>Seat {booking.seat}</span>
                    </div>
                    <div className="flex items-center gap-2 text-teal-700">
                      <Bus className="w-4 h-4" />
                      <span>{booking.busNumber}</span>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          booking.status === "confirmed"
                            ? "bg-green-100 text-green-700"
                            : booking.status === "completed"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right ml-6">
                  <p className="text-2xl font-bold text-teal-600 mb-3">₹{booking.fare}</p>
                  {booking.status === "confirmed" && (
                    <Button
                      onClick={() => cancelBooking(booking.id)}
                      variant="outline"
                      className="border-red-200 text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
