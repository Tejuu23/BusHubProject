"use client"

import { motion } from "framer-motion"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, DollarSign, Users, TrendingDown } from "lucide-react"

const monthlyData = [
  { month: "Jan", revenue: 45000, expenses: 20000, profit: 25000 },
  { month: "Feb", revenue: 52000, expenses: 22000, profit: 30000 },
  { month: "Mar", revenue: 48000, expenses: 21000, profit: 27000 },
  { month: "Apr", revenue: 61000, expenses: 24000, profit: 37000 },
  { month: "May", revenue: 72000, expenses: 26000, profit: 46000 },
  { month: "Jun", revenue: 88000, expenses: 30000, profit: 58000 },
]

const routeData = [
  { name: "Route 101", value: 35 },
  { name: "Route 102", value: 25 },
  { name: "Route 103", value: 20 },
  { name: "Route 104", value: 20 },
]

const COLORS = ["#0d9488", "#06b6d4", "#14b8a6", "#2dd4bf"]

export function ProfitAnalytics() {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <motion.div
        className="grid md:grid-cols-4 gap-4"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
      >
        {[
          {
            icon: DollarSign,
            label: "Total Revenue",
            value: "₹3,86,000",
            change: "+15%",
            positive: true,
          },
          {
            icon: TrendingUp,
            label: "Total Profit",
            value: "₹2,23,000",
            change: "+22%",
            positive: true,
          },
          {
            icon: Users,
            label: "Total Passengers",
            value: "12,450",
            change: "+8%",
            positive: true,
          },
          {
            icon: TrendingDown,
            label: "Operating Costs",
            value: "₹1,63,000",
            change: "+5%",
            positive: false,
          },
        ].map((stat, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl border border-teal-200 p-6 hover:shadow-lg transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-teal-900">{stat.value}</p>
              </div>
              <div className="bg-teal-100 p-3 rounded-lg">
                <stat.icon className="w-6 h-6 text-teal-600" />
              </div>
            </div>
            <div className={`mt-3 text-sm font-semibold ${stat.positive ? "text-green-600" : "text-red-600"}`}>
              {stat.change} from last month
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Trend */}
        <motion.div
          className="lg:col-span-2 bg-white rounded-xl border border-teal-200 p-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-bold text-teal-900 mb-4">Revenue vs Expenses Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0f2f1" />
              <XAxis dataKey="month" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "2px solid #0d9488",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#0d9488"
                strokeWidth={3}
                dot={{ fill: "#0d9488", r: 6 }}
                activeDot={{ r: 8 }}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#06b6d4"
                strokeWidth={3}
                dot={{ fill: "#06b6d4", r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Route Distribution */}
        <motion.div
          className="bg-white rounded-xl border border-teal-200 p-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg font-bold text-teal-900 mb-4">Revenue by Route</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={routeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {routeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Profit Breakdown */}
      <motion.div
        className="bg-white rounded-xl border border-teal-200 p-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="text-lg font-bold text-teal-900 mb-4">Monthly Profit Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0f2f1" />
            <XAxis dataKey="month" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "2px solid #0d9488",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Bar dataKey="profit" fill="#0d9488" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  )
}
