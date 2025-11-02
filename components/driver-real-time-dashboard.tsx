"use client"

import { motion } from "framer-motion"
import { useRealTimeUpdates } from "@/lib/real-time-context"
import { MapPin, AlertCircle, TrendingUp, Users } from "lucide-react"
import { useState, useEffect } from "react"

export function DriverRealTimeDashboard() {
  const { busUpdates } = useRealTimeUpdates()
  const [stats, setStats] = useState({
    totalDistance: 0,
    avgSpeed: 0,
    completedTrips: 0,
  })

  useEffect(() => {
    // Simulate dashboard data accumulation
    const update = Array.from(busUpdates.values())[0]
    if (update) {
      setStats({
        totalDistance: 25.5 + Math.random() * 5,
        avgSpeed: update.speed,
        completedTrips: 4,
      })
    }
  }, [busUpdates])

  const currentBus = Array.from(busUpdates.values())[0]

  if (!currentBus) {
    return <div className="text-center text-gray-500">No active route</div>
  }

  return (
    <div className="space-y-6">
      {/* Current Route Status */}
      <motion.div
        className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-xl p-6 text-white"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">{currentBus.route}</h3>
            <p className="text-cyan-100 mb-4">Active route in progress</p>
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                className="w-3 h-3 bg-green-300 rounded-full"
              />
              <span className="text-sm">LIVE - {currentBus.passengerCount} passengers</span>
            </div>
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="text-4xl opacity-20"
          >
            🚌
          </motion.div>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        {[
          { icon: TrendingUp, label: "Distance Covered", value: `${stats.totalDistance.toFixed(1)} km` },
          { icon: MapPin, label: "Current Speed", value: `${currentBus.speed} km/h` },
          { icon: Users, label: "Passengers", value: `${currentBus.passengerCount}/${currentBus.capacity}` },
          { icon: AlertCircle, label: "Completed Trips", value: stats.completedTrips },
        ].map((metric, idx) => (
          <motion.div
            key={idx}
            className="bg-white rounded-lg border border-teal-200 p-4 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -2 }}
          >
            <metric.icon className="w-6 h-6 text-teal-600 mx-auto mb-2" />
            <p className="text-xs text-gray-600">{metric.label}</p>
            <p className="text-xl font-bold text-teal-900 mt-1">{metric.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Next Stop Info */}
      <motion.div
        className="bg-white rounded-xl border border-teal-200 p-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h4 className="text-lg font-bold text-teal-900 mb-4">Next Stop</h4>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Stop</p>
            <p className="text-xl font-bold text-teal-900">{currentBus.nextStop}</p>
          </div>
          <motion.div
            className="text-center"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
          >
            <p className="text-sm text-gray-600 mb-1">ETA</p>
            <p className="text-3xl font-bold text-teal-600">{currentBus.eta} min</p>
          </motion.div>
          <motion.div className="text-right">
            <p className="text-sm text-gray-600 mb-1">Last Updated</p>
            <p className="text-sm text-teal-600 font-mono">{currentBus.timestamp.toLocaleTimeString()}</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
