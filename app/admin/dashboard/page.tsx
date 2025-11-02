"use client"

import { motion } from "framer-motion"
import { AdminScheduleEditor } from "@/components/admin-schedule-editor"
import { DriverRealTimeDashboard } from "@/components/driver-real-time-dashboard"

export default function AdminDashboardPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-50 p-6">
      <motion.div
        className="max-w-7xl mx-auto space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-teal-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage schedules, monitor fleet performance, and real-time updates</p>
        </motion.div>

        {/* Schedule Management */}
        <motion.div
          className="bg-white rounded-xl border border-teal-200 p-8 shadow-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <AdminScheduleEditor
            onUpdate={(schedule) => {
              console.log("[v0] Schedule updated:", schedule)
            }}
          />
        </motion.div>

        {/* Driver Performance */}
        <motion.div
          className="bg-white rounded-xl border border-teal-200 p-8 shadow-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-teal-900 mb-6">Driver Performance Monitor</h2>
          <DriverRealTimeDashboard />
        </motion.div>

        {/* System Alerts */}
        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            {
              title: "System Status",
              value: "All Systems Operational",
              status: "success",
              icon: "✓",
            },
            {
              title: "Fleet Health",
              value: "23 of 24 buses active",
              status: "warning",
              icon: "!",
            },
            {
              title: "Network Status",
              value: "100% uptime (30 days)",
              status: "success",
              icon: "✓",
            },
          ].map((alert, index) => (
            <motion.div
              key={index}
              className={`rounded-xl p-6 border-2 ${
                alert.status === "success" ? "bg-green-50 border-green-300" : "bg-yellow-50 border-yellow-300"
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span
                  className={`text-2xl font-bold ${alert.status === "success" ? "text-green-600" : "text-yellow-600"}`}
                >
                  {alert.icon}
                </span>
                <p className={`font-semibold ${alert.status === "success" ? "text-green-900" : "text-yellow-900"}`}>
                  {alert.title}
                </p>
              </div>
              <p className={`text-sm ${alert.status === "success" ? "text-green-700" : "text-yellow-700"}`}>
                {alert.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
