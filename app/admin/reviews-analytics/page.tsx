"use client"

import { motion } from "framer-motion"
import { ReviewAnalytics } from "@/components/review-analytics"
import { Star } from "lucide-react"

export default function ReviewsAnalyticsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-50 p-6">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <motion.div className="mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <div className="flex items-center gap-3 mb-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
            </motion.div>
            <h1 className="text-4xl font-bold text-teal-900">Review Analytics</h1>
          </div>
          <p className="text-gray-600 pl-11">Comprehensive analysis of passenger feedback and ratings</p>
        </motion.div>

        {/* Analytics Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <ReviewAnalytics />
        </motion.div>
      </motion.div>
    </div>
  )
}
