"use client"

import { motion } from "framer-motion"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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
import { Star, TrendingUp, Users } from "lucide-react"

const ratingDistribution = [
  { stars: "5 Stars", count: 340 },
  { stars: "4 Stars", count: 245 },
  { stars: "3 Stars", count: 98 },
  { stars: "2 Stars", count: 32 },
  { stars: "1 Star", count: 15 },
]

const reviewTrend = [
  { month: "Jan", reviews: 120, avgRating: 4.2 },
  { month: "Feb", reviews: 145, avgRating: 4.3 },
  { month: "Mar", reviews: 168, avgRating: 4.4 },
  { month: "Apr", reviews: 192, avgRating: 4.5 },
  { month: "May", reviews: 215, avgRating: 4.6 },
  { month: "Jun", reviews: 230, avgRating: 4.6 },
]

const categoryRatings = [
  { category: "Cleanliness", rating: 4.7 },
  { category: "Comfort", rating: 4.5 },
  { category: "Driver Behavior", rating: 4.8 },
  { category: "Punctuality", rating: 4.6 },
  { category: "Safety", rating: 4.9 },
  { category: "Value for Money", rating: 4.4 },
]

const COLORS = ["#0d9488", "#06b6d4", "#14b8a6", "#2dd4bf", "#99f6e4"]

export function ReviewAnalytics() {
  return (
    <div className="space-y-8">
      {/* Overall Stats */}
      <motion.div
        className="grid md:grid-cols-3 gap-6"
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
            label: "Total Reviews",
            value: "730",
            icon: Users,
            trend: "+42 this month",
          },
          {
            label: "Average Rating",
            value: "4.6/5.0",
            icon: Star,
            trend: "+0.2 from last month",
          },
          {
            label: "Satisfaction Rate",
            value: "92.1%",
            icon: TrendingUp,
            trend: "Passengers satisfied",
          },
        ].map((stat, index) => (
          <motion.div
            key={index}
            className="bg-gradient-to-br from-white to-teal-50 rounded-xl border border-teal-200 p-6 hover:shadow-lg transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-teal-900">{stat.value}</p>
              </div>
              <div className="bg-teal-100 p-3 rounded-lg">
                <stat.icon className="w-6 h-6 text-teal-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500">{stat.trend}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Rating Distribution and Trends */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Rating Distribution */}
        <motion.div
          className="bg-white rounded-xl border border-teal-200 p-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-bold text-teal-900 mb-4">Rating Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ratingDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0f2f1" />
              <XAxis dataKey="stars" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "2px solid #0d9488",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="count" fill="#0d9488" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Review Trend */}
        <motion.div
          className="bg-white rounded-xl border border-teal-200 p-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-bold text-teal-900 mb-4">Review Trend (6 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={reviewTrend}>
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
                dataKey="reviews"
                stroke="#0d9488"
                strokeWidth={3}
                dot={{ fill: "#0d9488", r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Category Ratings and Pie Chart */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Category-wise Ratings */}
        <motion.div
          className="bg-white rounded-xl border border-teal-200 p-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg font-bold text-teal-900 mb-4">Category-wise Ratings</h3>
          <div className="space-y-4">
            {categoryRatings.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-teal-900">{category.category}</p>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(category.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-teal-500 to-cyan-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(category.rating / 5) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.4 + index * 0.05 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Satisfaction Pie Chart */}
        <motion.div
          className="bg-white rounded-xl border border-teal-200 p-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg font-bold text-teal-900 mb-4">Satisfaction Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: "Very Satisfied", value: 45 },
                  { name: "Satisfied", value: 35 },
                  { name: "Neutral", value: 15 },
                  { name: "Unsatisfied", value: 4 },
                  { name: "Very Unsatisfied", value: 1 },
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {COLORS.map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  )
}
