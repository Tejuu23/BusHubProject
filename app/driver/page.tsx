"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Bus, MapPin, Users, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"
import { mockSchedules, mockRoutes, mockDrivers } from "@/lib/mock-data"

export default function DriverPage() {
  const [currentDriver] = useState(mockDrivers[0]) // Simulating logged-in driver
  const driverSchedules = mockSchedules.filter((s) => s.driverId === currentDriver.id)
  const currentSchedule = driverSchedules[0]
  const currentRoute = mockRoutes.find((r) => r.id === currentSchedule?.routeId)

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-cyan-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <Bus className="w-8 h-8 text-cyan-600" />
            <h1 className="text-2xl font-bold text-cyan-900">BusHub Driver</h1>
          </Link>
          <div className="text-right">
            <p className="text-sm text-cyan-600">Welcome back</p>
            <p className="font-bold text-cyan-900">{currentDriver.name}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Current Trip Status */}
        {currentSchedule && (
          <Card className="p-6 border-cyan-200 bg-gradient-to-r from-cyan-50 to-teal-50 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-cyan-900">Current Trip</h2>
              <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                On Schedule
              </span>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-cyan-600 font-medium mb-1">Route</p>
                <p className="text-lg font-bold text-cyan-900">
                  {currentRoute?.startPoint} → {currentRoute?.endPoint}
                </p>
              </div>
              <div>
                <p className="text-sm text-cyan-600 font-medium mb-1">Departure</p>
                <p className="text-lg font-bold text-cyan-900">{currentSchedule.departureTime}</p>
              </div>
              <div>
                <p className="text-sm text-cyan-600 font-medium mb-1">Bus Number</p>
                <p className="text-lg font-bold text-cyan-900">BUS-001</p>
              </div>
              <div>
                <p className="text-sm text-cyan-600 font-medium mb-1">Passengers</p>
                <p className="text-lg font-bold text-cyan-900">
                  {currentSchedule.totalSeats - currentSchedule.availableSeats}/{currentSchedule.totalSeats}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-cyan-200">
            <Clock className="w-8 h-8 text-cyan-600 mb-3" />
            <p className="text-sm text-cyan-600 font-medium">Trips Today</p>
            <p className="text-3xl font-bold text-cyan-900">{driverSchedules.length}</p>
          </Card>

          <Card className="p-6 border-cyan-200">
            <Users className="w-8 h-8 text-cyan-600 mb-3" />
            <p className="text-sm text-cyan-600 font-medium">Total Passengers</p>
            <p className="text-3xl font-bold text-cyan-900">
              {driverSchedules.reduce((sum, s) => sum + (s.totalSeats - s.availableSeats), 0)}
            </p>
          </Card>

          <Card className="p-6 border-cyan-200">
            <MapPin className="w-8 h-8 text-cyan-600 mb-3" />
            <p className="text-sm text-cyan-600 font-medium">Total Distance</p>
            <p className="text-3xl font-bold text-cyan-900">
              {driverSchedules.reduce((sum, s) => {
                const route = mockRoutes.find((r) => r.id === s.routeId)
                return sum + (route?.distance || 0)
              }, 0)}{" "}
              km
            </p>
          </Card>

          <Card className="p-6 border-cyan-200">
            <Bus className="w-8 h-8 text-cyan-600 mb-3" />
            <p className="text-sm text-cyan-600 font-medium">Assigned Bus</p>
            <p className="text-3xl font-bold text-cyan-900">BUS-001</p>
          </Card>
        </div>

        {/* Today's Schedule */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-cyan-900 mb-4">Today's Schedule</h3>
          <div className="space-y-4">
            {driverSchedules.map((schedule, index) => {
              const route = mockRoutes.find((r) => r.id === schedule.routeId)
              return (
                <Card key={schedule.id} className="p-6 border-cyan-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm font-bold">
                          Trip {index + 1}
                        </span>
                        <h4 className="text-lg font-bold text-cyan-900">
                          {route?.startPoint} → {route?.endPoint}
                        </h4>
                      </div>
                      <div className="grid md:grid-cols-5 gap-4 text-sm">
                        <div className="flex items-center gap-2 text-cyan-700">
                          <Clock className="w-4 h-4" />
                          <span>
                            {schedule.departureTime} - {schedule.arrivalTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-cyan-700">
                          <MapPin className="w-4 h-4" />
                          <span>{route?.distance} km</span>
                        </div>
                        <div className="flex items-center gap-2 text-cyan-700">
                          <Users className="w-4 h-4" />
                          <span>{schedule.totalSeats - schedule.availableSeats} passengers</span>
                        </div>
                        <div className="text-cyan-700">
                          <span className="font-medium">{schedule.availableSeats} seats available</span>
                        </div>
                        <div className="text-right">
                          <span className="text-cyan-600 font-medium">₹{schedule.fare} per ticket</span>
                        </div>
                      </div>
                    </div>
                    <Button className="ml-4 bg-cyan-600 hover:bg-cyan-700">View Details</Button>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Route Details */}
        {currentRoute && (
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-cyan-900 mb-4">Route Details</h3>
            <Card className="p-6 border-cyan-200">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-cyan-900 mb-4">Route Information</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-cyan-600 font-medium">Route Name</p>
                      <p className="text-cyan-900">{currentRoute.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-cyan-600 font-medium">Distance</p>
                      <p className="text-cyan-900">{currentRoute.distance} km</p>
                    </div>
                    <div>
                      <p className="text-sm text-cyan-600 font-medium">Estimated Time</p>
                      <p className="text-cyan-900">{currentRoute.estimatedTime} minutes</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-cyan-900 mb-4">Stops</h4>
                  <div className="space-y-2">
                    {currentRoute.stops.map((stop, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <span className="px-2 py-1 bg-cyan-100 text-cyan-700 rounded text-xs font-bold">
                          {index + 1}
                        </span>
                        <p className="text-cyan-900 pt-1">{stop}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Passenger List */}
        {currentSchedule && (
          <div>
            <h3 className="text-2xl font-bold text-cyan-900 mb-4">Passenger List - Current Trip</h3>
            <Card className="p-6 border-cyan-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-cyan-200">
                      <th className="text-left py-3 px-4 font-bold text-cyan-900">Seat</th>
                      <th className="text-left py-3 px-4 font-bold text-cyan-900">Passenger Name</th>
                      <th className="text-left py-3 px-4 font-bold text-cyan-900">Email</th>
                      <th className="text-left py-3 px-4 font-bold text-cyan-900">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { seat: "A-01", name: "John Doe", email: "john@example.com", status: "Boarded" },
                      { seat: "A-02", name: "Jane Smith", email: "jane@example.com", status: "Boarded" },
                      { seat: "A-03", name: "Mike Johnson", email: "mike@example.com", status: "Pending" },
                      { seat: "B-01", name: "Sarah Williams", email: "sarah@example.com", status: "Boarded" },
                      { seat: "B-02", name: "Tom Brown", email: "tom@example.com", status: "Boarded" },
                    ].map((passenger) => (
                      <tr key={passenger.seat} className="border-b border-cyan-100 hover:bg-cyan-50">
                        <td className="py-3 px-4 font-bold text-cyan-900">{passenger.seat}</td>
                        <td className="py-3 px-4 text-cyan-900">{passenger.name}</td>
                        <td className="py-3 px-4 text-cyan-700">{passenger.email}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              passenger.status === "Boarded"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {passenger.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
