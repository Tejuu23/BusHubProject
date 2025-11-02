"use client"

import { motion } from "framer-motion"
import { PassengerReviews } from "@/components/passenger-reviews"
import { Star, MessageSquare } from "lucide-react"

export default function PassengerReviewsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-50 p-6">
      <motion.div className="max-w-5xl mx-auto" variants={containerVariants} initial="hidden" animate="visible">
        {/* Header */}
        <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
            </motion.div>
            <h1 className="text-4xl font-bold text-teal-900">Share Your Experience</h1>
          </div>
          <p className="text-gray-600 pl-11">Your feedback helps us improve our service</p>
        </motion.div>

        {/* Info Cards */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            {
              icon: Star,
              title: "Rate Your Trip",
              description: "Give a star rating based on your experience (1-5 stars)",
            },
            {
              icon: MessageSquare,
              title: "Leave a Review",
              description: "Share detailed feedback about your journey with us",
            },
          ].map((card, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl border border-teal-200 p-6 hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -4 }}
            >
              <card.icon className="w-8 h-8 text-teal-600 mb-3" />
              <h3 className="text-lg font-bold text-teal-900 mb-1">{card.title}</h3>
              <p className="text-gray-600">{card.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Reviews Component */}
        <motion.div
          className="bg-white rounded-xl border border-teal-200 p-8 shadow-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <PassengerReviews />
        </motion.div>
      </motion.div>
    </div>
  )
}
