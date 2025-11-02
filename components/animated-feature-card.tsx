"use client"
import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  delay?: number
}

export function AnimatedFeatureCard({ icon, title, description, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{
        y: -12,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
      }}
      className="bg-white p-6 rounded-lg border border-teal-200 hover:border-teal-400 transition-all"
    >
      <motion.div whileHover={{ scale: 1.2, rotate: 5 }} transition={{ type: "spring", stiffness: 400 }}>
        {icon}
      </motion.div>
      <h4 className="font-bold text-teal-900 mb-2 mt-4">{title}</h4>
      <p className="text-sm text-teal-700">{description}</p>
    </motion.div>
  )
}
