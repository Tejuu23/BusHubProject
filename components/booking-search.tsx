"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { mockRoutes, mockSchedules } from "@/lib/mock-data"
import { MapPin, Calendar, Users } from "lucide-react"

export function BookingSearch() {
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState("1")
  const [results, setResults] = useState<typeof mockSchedules>([])
  const [searched, setSearched] = useState(false)

  const handleSearch = () => {
    if (from && to && date) {
      // Filter schedules based on search criteria
      const filtered = mockSchedules.filter((schedule) => {
        const route = mockRoutes.find((r) => r.id === schedule.routeId)
        return (
          route &&
          route.startPoint.toLowerCase().includes(from.toLowerCase()) &&
          route.endPoint.toLowerCase().includes(to.toLowerCase()) &&
          schedule.date === date
        )
      })
      setResults(filtered)
      setSearched(true)
    }
  }

  const uniqueStartPoints = [...new Set(mockRoutes.map((r) => r.startPoint))]
  const uniqueEndPoints = [...new Set(mockRoutes.map((r) => r.endPoint))]

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <Card className="p-6 border-teal-200 bg-white">
        <h2 className="text-xl font-bold text-teal-900 mb-4">Search Buses</h2>
        <div className="grid md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-teal-900 mb-2">From</label>
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">Select departure</option>
              {uniqueStartPoints.map((point) => (
                <option key={point} value={point}>
                  {point}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-teal-900 mb-2">To</label>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">Select destination</option>
              {uniqueEndPoints.map((point) => (
                <option key={point} value={point}>
                  {point}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-teal-900 mb-2">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-teal-900 mb-2">Passengers</label>
            <select
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className="w-full px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "Passenger" : "Passengers"}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <Button onClick={handleSearch} className="w-full bg-teal-600 hover:bg-teal-700 text-white">
              Search
            </Button>
          </div>
        </div>
      </Card>

      {/* Search Results */}
      {searched && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-teal-900">{results.length} buses found</h3>
          {results.length > 0 ? (
            results.map((schedule) => {
              const route = mockRoutes.find((r) => r.id === schedule.routeId)
              return (
                <Card key={schedule.id} className="p-6 border-teal-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="font-bold text-teal-900 mb-2">
                        {route?.startPoint} → {route?.endPoint}
                      </h4>
                      <div className="flex gap-6 text-sm text-teal-700">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{schedule.departureTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{route?.distance} km</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{schedule.availableSeats} seats available</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-teal-600 mb-2">₹{schedule.fare}</p>
                      <Button className="bg-teal-600 hover:bg-teal-700">Book Now</Button>
                    </div>
                  </div>
                </Card>
              )
            })
          ) : (
            <Card className="p-6 border-teal-200 text-center">
              <p className="text-teal-700">No buses found for your search criteria</p>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
