"use client"

import { motion } from "framer-motion"
import { PassengerReviews } from "@/components/passenger-reviews"

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-50 p-6">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <motion.div className="mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <h1 className="text-4xl font-bold text-teal-900 mb-2">Passenger Reviews</h1>
          <p className="text-gray-600">Monitor customer feedback and service ratings</p>
        </motion.div>

        {/* Reviews Component */}
        <motion.div className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <PassengerReviews />
        </motion.div>
      </motion.div>
    </div>
  )
}
