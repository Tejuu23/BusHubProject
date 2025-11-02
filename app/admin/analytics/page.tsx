"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, ArrowDownRight, BarChart3 } from "lucide-react"
import { ProfitAnalytics } from "@/components/profit-analytics"
import { LiveBusTracker } from "@/components/live-bus-tracker"

export default function AnalyticsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-50 p-6">
      <motion.div className="max-w-7xl mx-auto" variants={containerVariants} initial="hidden" animate="visible">
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-teal-900 mb-2">Business Analytics</h1>
              <p className="text-gray-600">Monitor revenue, profit trends, and operational metrics</p>
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="opacity-20"
            >
              <BarChart3 className="w-16 h-16 text-teal-600" />
            </motion.div>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <motion.div
          className="grid md:grid-cols-4 gap-4 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            {
              label: "Total Revenue (YTD)",
              value: "₹45,86,000",
              change: "+28%",
              positive: true,
              icon: "📈",
            },
            {
              label: "Net Profit (YTD)",
              value: "₹18,92,000",
              change: "+35%",
              positive: true,
              icon: "💰",
            },
            {
              label: "Operating Efficiency",
              value: "92.5%",
              change: "+5.2%",
              positive: true,
              icon: "⚡",
            },
            {
              label: "Customer Satisfaction",
              value: "4.6/5.0",
              change: "+0.3",
              positive: true,
              icon: "⭐",
            },
          ].map((kpi, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl border border-teal-200 p-6 hover:shadow-xl transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-3xl">{kpi.icon}</span>
                <motion.div
                  className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                    kpi.positive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  {kpi.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {kpi.change}
                </motion.div>
              </div>
              <p className="text-xs text-gray-600 mb-2">{kpi.label}</p>
              <p className="text-2xl font-bold text-teal-900">{kpi.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Analytics Component */}
        <motion.div className="bg-white rounded-xl border border-teal-200 p-8 shadow-sm" variants={itemVariants}>
          <ProfitAnalytics />
        </motion.div>

        {/* Additional Insights */}
        <motion.div
          className="grid lg:grid-cols-2 gap-6 mt-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Route Performance */}
          <motion.div className="bg-white rounded-xl border border-teal-200 p-6" variants={itemVariants}>
            <h3 className="text-lg font-bold text-teal-900 mb-4">Top Performing Routes</h3>
            <div className="space-y-4">
              {[
                { route: "Route 101: City Center → Airport", passengers: 2450, revenue: 367500 },
                { route: "Route 102: Station → Mall", passengers: 1890, revenue: 141750 },
                { route: "Route 103: Park → Hospital", passengers: 1650, revenue: 124125 },
              ].map((route, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg hover:shadow-md transition-shadow"
                  whileHover={{ x: 4 }}
                >
                  <div>
                    <p className="font-medium text-teal-900">{route.route}</p>
                    <p className="text-xs text-gray-600 mt-1">{route.passengers} passengers this month</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-teal-600">₹{route.revenue.toLocaleString()}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Real-time Bus Tracking Integration */}
          <motion.div className="bg-white rounded-xl border border-teal-200 p-6" variants={itemVariants}>
            <h3 className="text-lg font-bold text-teal-900 mb-4">Fleet Overview - Live</h3>
            <LiveBusTracker busId="bus-101" />
          </motion.div>
        </motion.div>

        {/* Performance Summary */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mt-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            {
              title: "Monthly Growth",
              value: "+22%",
              description: "vs previous month",
              color: "from-green-500 to-emerald-500",
            },
            {
              title: "Avg Trip Duration",
              value: "42 min",
              description: "across all routes",
              color: "from-blue-500 to-cyan-500",
            },
            {
              title: "Cost per Passenger",
              value: "₹28",
              description: "operational efficiency",
              color: "from-orange-500 to-red-500",
            },
          ].map((metric, index) => (
            <motion.div
              key={index}
              className={`bg-gradient-to-br ${metric.color} rounded-xl p-6 text-white`}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <p className="text-white/80 text-sm mb-2">{metric.title}</p>
              <p className="text-4xl font-bold mb-1">{metric.value}</p>
              <p className="text-white/60 text-xs">{metric.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
