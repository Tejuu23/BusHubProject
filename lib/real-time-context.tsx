"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"

interface BusUpdate {
  busId: string
  route: string
  lat: number
  lng: number
  speed: number
  nextStop: string
  eta: number
  passengerCount: number
  capacity: number
  timestamp: Date
}

interface ScheduleUpdate {
  routeId: string
  newDepartureTime: string
  newArrivalTime: string
  newFare: number
  updatedAt: Date
  updatedBy: string
}

interface RealTimeContextType {
  busUpdates: Map<string, BusUpdate>
  scheduleUpdates: Map<string, ScheduleUpdate>
  updateBusLocation: (update: BusUpdate) => void
  updateSchedule: (update: ScheduleUpdate) => void
  subscribeToUpdates: (callback: () => void) => () => void
}

const RealTimeContext = createContext<RealTimeContextType | undefined>(undefined)

export function RealTimeProvider({ children }: { children: React.ReactNode }) {
  const [busUpdates, setBusUpdates] = useState<Map<string, BusUpdate>>(new Map())
  const [scheduleUpdates, setScheduleUpdates] = useState<Map<string, ScheduleUpdate>>(new Map())
  const [subscribers, setSubscribers] = useState<Set<() => void>>(new Set())

  const updateBusLocation = useCallback(
    (update: BusUpdate) => {
      setBusUpdates((prev) => new Map(prev).set(update.busId, update))
      subscribers.forEach((cb) => cb())
    },
    [subscribers],
  )

  const updateSchedule = useCallback(
    (update: ScheduleUpdate) => {
      setScheduleUpdates((prev) => new Map(prev).set(update.routeId, update))
      subscribers.forEach((cb) => cb())
    },
    [subscribers],
  )

  const subscribeToUpdates = useCallback((callback: () => void) => {
    setSubscribers((prev) => new Set(prev).add(callback))
    return () => {
      setSubscribers((prev) => {
        const newSet = new Set(prev)
        newSet.delete(callback)
        return newSet
      })
    }
  }, [])

  // Simulate real-time bus updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate bus movement
      const busId = "bus-101"
      const currentUpdate = busUpdates.get(busId)
      if (!currentUpdate) {
        const initialUpdate: BusUpdate = {
          busId,
          route: "Route 101: City Center → Airport",
          lat: 28.6139 + Math.random() * 0.05,
          lng: 77.209 + Math.random() * 0.05,
          speed: Math.floor(Math.random() * 60) + 20,
          nextStop: "Main Station",
          eta: Math.floor(Math.random() * 15) + 5,
          passengerCount: Math.floor(Math.random() * 40) + 15,
          capacity: 45,
          timestamp: new Date(),
        }
        updateBusLocation(initialUpdate)
      } else {
        const updatedUpdate: BusUpdate = {
          ...currentUpdate,
          lat: currentUpdate.lat + (Math.random() - 0.5) * 0.01,
          lng: currentUpdate.lng + (Math.random() - 0.5) * 0.01,
          speed: Math.floor(Math.random() * 60) + 20,
          eta: Math.max(1, currentUpdate.eta - 1),
          passengerCount: Math.min(
            currentUpdate.capacity,
            Math.max(0, currentUpdate.passengerCount + Math.floor(Math.random() * 3) - 1),
          ),
          timestamp: new Date(),
        }
        updateBusLocation(updatedUpdate)
      }
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [busUpdates, updateBusLocation])

  return (
    <RealTimeContext.Provider
      value={{
        busUpdates,
        scheduleUpdates,
        updateBusLocation,
        updateSchedule,
        subscribeToUpdates,
      }}
    >
      {children}
    </RealTimeContext.Provider>
  )
}

export function useRealTimeUpdates() {
  const context = useContext(RealTimeContext)
  if (!context) {
    throw new Error("useRealTimeUpdates must be used within RealTimeProvider")
  }
  return context
}
