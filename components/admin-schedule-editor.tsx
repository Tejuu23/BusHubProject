"use client"

import { motion } from "framer-motion"
import { Edit2, Save, Clock, MapPin } from "lucide-react"
import { useState } from "react"

interface Schedule {
  id: string
  route: string
  departureTime: string
  arrivalTime: string
  capacity: number
  fare: number
}

interface AdminScheduleEditorProps {
  onUpdate?: (schedule: Schedule) => void
}

export function AdminScheduleEditor({ onUpdate }: AdminScheduleEditorProps) {
  const [schedules, setSchedules] = useState<Schedule[]>([
    {
      id: "1",
      route: "City Center → Airport",
      departureTime: "06:00",
      arrivalTime: "07:30",
      capacity: 45,
      fare: 150,
    },
    {
      id: "2",
      route: "Station → Mall",
      departureTime: "08:00",
      arrivalTime: "08:45",
      capacity: 50,
      fare: 75,
    },
  ])

  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<Partial<Schedule>>({})

  const handleEdit = (schedule: Schedule) => {
    setEditingId(schedule.id)
    setEditData(schedule)
  }

  const handleSave = () => {
    if (editingId) {
      const updated = schedules.map((s) => (s.id === editingId ? { ...s, ...editData } : s))
      setSchedules(updated)
      onUpdate?.(updated.find((s) => s.id === editingId)!)
      setEditingId(null)
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditData({})
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-teal-900">Bus Schedules</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700"
        >
          Add Schedule
        </motion.button>
      </div>

      <div className="grid gap-4">
        {schedules.map((schedule, index) => (
          <motion.div
            key={schedule.id}
            className="bg-white rounded-xl border border-teal-200 overflow-hidden hover:shadow-lg transition-shadow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {editingId === schedule.id ? (
              /* Edit Mode */
              <div className="p-6 space-y-4 bg-gradient-to-br from-teal-50 to-cyan-50">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-teal-900 mb-2">Route</label>
                    <input
                      type="text"
                      value={editData.route || ""}
                      onChange={(e) => setEditData({ ...editData, route: e.target.value })}
                      className="w-full px-3 py-2 border border-teal-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-teal-900 mb-2">Fare (₹)</label>
                    <input
                      type="number"
                      value={editData.fare || ""}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          fare: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 border border-teal-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-teal-900 mb-2">Departure</label>
                    <input
                      type="time"
                      value={editData.departureTime || ""}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          departureTime: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-teal-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-teal-900 mb-2">Arrival</label>
                    <input
                      type="time"
                      value={editData.arrivalTime || ""}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          arrivalTime: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-teal-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-teal-900 mb-2">Capacity</label>
                    <input
                      type="number"
                      value={editData.capacity || ""}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          capacity: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 border border-teal-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCancel}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-400"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSave}
                    className="px-4 py-2 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </motion.button>
                </div>
              </div>
            ) : (
              /* View Mode */
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5 text-teal-600" />
                      <h4 className="font-bold text-teal-900">{schedule.route}</h4>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-cyan-600" />
                        {schedule.departureTime} → {schedule.arrivalTime}
                      </div>
                      <span className="text-teal-600 font-semibold">₹{schedule.fare}</span>
                      <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded">{schedule.capacity} seats</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleEdit(schedule)}
                    className="text-teal-600 hover:text-teal-700 p-2 hover:bg-teal-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
