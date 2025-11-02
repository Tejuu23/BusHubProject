"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useRealTimeUpdates } from "@/lib/real-time-context"
import { Bell, Clock, DollarSign } from "lucide-react"
import { useEffect, useState } from "react"

export function ScheduleUpdateNotification() {
  const { scheduleUpdates, subscribeToUpdates } = useRealTimeUpdates()
  const [updates, setUpdates] = useState<Array<any>>([])
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    const newUpdates = Array.from(scheduleUpdates.values()).map((update, idx) => ({
      ...update,
      id: `${update.routeId}-${idx}`,
    }))
    setUpdates(newUpdates)

    const unsubscribe = subscribeToUpdates(() => {
      const updatedList = Array.from(scheduleUpdates.values()).map((update, idx) => ({
        ...update,
        id: `${update.routeId}-${idx}`,
      }))
      setUpdates(updatedList)
    })

    return unsubscribe
  }, [scheduleUpdates, subscribeToUpdates])

  const handleDismiss = (id: string) => {
    setDismissedIds((prev) => new Set(prev).add(id))
  }

  const visibleUpdates = updates.filter((u) => !dismissedIds.has(u.id))

  return (
    <div className="fixed bottom-6 right-6 z-40 space-y-3 max-w-md">
      <AnimatePresence mode="popLayout">
        {visibleUpdates.map((update, index) => (
          <motion.div
            key={update.id}
            className="bg-white rounded-lg shadow-lg border-l-4 border-teal-600 overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="p-4">
              <div className="flex items-start gap-3">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Bell className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                </motion.div>

                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-1">Schedule Updated</h4>
                  <p className="text-sm text-gray-600 mb-3">{update.updatedBy} updated route timings</p>

                  <div className="space-y-2 mb-3">
                    {update.newDepartureTime && (
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-cyan-600" />
                        <span className="text-gray-700">
                          Departure: <span className="font-semibold">{update.newDepartureTime}</span>
                        </span>
                      </div>
                    )}
                    {update.newArrivalTime && (
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-cyan-600" />
                        <span className="text-gray-700">
                          Arrival: <span className="font-semibold">{update.newArrivalTime}</span>
                        </span>
                      </div>
                    )}
                    {update.newFare && (
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        <span className="text-gray-700">
                          Fare: <span className="font-semibold">₹{update.newFare}</span>
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-gray-500">{update.updatedAt.toLocaleTimeString()}</p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleDismiss(update.id)}
                  className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                >
                  ✕
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
