"use client"

import { motion } from "framer-motion"
import { useRealTimeUpdates } from "@/lib/real-time-context"
import { MapPin, Users, Zap, Clock } from "lucide-react"
import { useEffect, useState } from "react"

interface LiveBusTrackerProps {
  busId: string
}

export function LiveBusTracker({ busId }: LiveBusTrackerProps) {
  const { busUpdates, subscribeToUpdates } = useRealTimeUpdates()
  const [update, setUpdate] = useState(busUpdates.get(busId))

  useEffect(() => {
    setUpdate(busUpdates.get(busId))
    const unsubscribe = subscribeToUpdates(() => {
      setUpdate(busUpdates.get(busId))
    })
    return unsubscribe
  }, [busId, busUpdates, subscribeToUpdates])

  if (!update) {
    return <div className="text-center text-gray-500">Loading bus data...</div>
  }

  const occupancyPercent = (update.passengerCount / update.capacity) * 100

  return (
    <div className="space-y-4">
      <motion.div
        className="bg-white rounded-xl border border-teal-200 p-6 hover:shadow-lg transition-shadow"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <motion.h3
              className="text-xl font-bold text-teal-900 mb-1 flex items-center gap-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="w-2 h-2 bg-green-500 rounded-full"
              />
              Live Tracking
            </motion.h3>
            <p className="text-sm text-teal-600">{update.route}</p>
          </div>
          <motion.div
            className="bg-gradient-to-r from-teal-100 to-cyan-100 px-3 py-1 rounded-full text-xs font-semibold text-teal-700"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            LIVE
          </motion.div>
        </div>

        {/* Location Info */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <motion.div className="flex items-center gap-3 bg-teal-50 p-4 rounded-lg" whileHover={{ x: 4 }}>
            <MapPin className="w-5 h-5 text-teal-600 flex-shrink-0" />
            <div>
              <p className="text-xs text-teal-600">Current Location</p>
              <p className="font-mono text-sm text-teal-900">
                {update.lat.toFixed(4)}°N, {update.lng.toFixed(4)}°E
              </p>
            </div>
          </motion.div>

          <motion.div className="flex items-center gap-3 bg-cyan-50 p-4 rounded-lg" whileHover={{ x: 4 }}>
            <Clock className="w-5 h-5 text-cyan-600 flex-shrink-0" />
            <div>
              <p className="text-xs text-cyan-600">Next Stop ETA</p>
              <p className="font-semibold text-cyan-900">
                {update.nextStop} in {update.eta} mins
              </p>
            </div>
          </motion.div>

          <motion.div className="flex items-center gap-3 bg-orange-50 p-4 rounded-lg" whileHover={{ x: 4 }}>
            <Zap className="w-5 h-5 text-orange-600 flex-shrink-0" />
            <div>
              <p className="text-xs text-orange-600">Current Speed</p>
              <p className="font-semibold text-orange-900">{update.speed} km/h</p>
            </div>
          </motion.div>

          <motion.div className="flex items-center gap-3 bg-purple-50 p-4 rounded-lg" whileHover={{ x: 4 }}>
            <Users className="w-5 h-5 text-purple-600 flex-shrink-0" />
            <div>
              <p className="text-xs text-purple-600">Occupancy</p>
              <p className="font-semibold text-purple-900">
                {update.passengerCount}/{update.capacity}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Occupancy Bar */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-700">Bus Capacity</p>
            <p className="text-sm font-semibold text-teal-600">{Math.round(occupancyPercent)}% full</p>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-teal-500 to-cyan-500"
              initial={{ width: 0 }}
              animate={{ width: `${occupancyPercent}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </motion.div>

      {/* Last Update Info */}
      <motion.div
        className="text-xs text-gray-500 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Updated at {update.timestamp.toLocaleTimeString()}
      </motion.div>
    </div>
  )
}
