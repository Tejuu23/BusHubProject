"use client"
import { motion } from "framer-motion"
import type { ReactNode } from "react"
import Link from "next/link"

interface DashboardCardProps {
  href?: string
  icon: ReactNode
  title: string
  description: string
  delay?: number
  isAdmin?: boolean
}

export function AnimatedDashboardCard({
  href,
  icon,
  title,
  description,
  delay = 0,
  isAdmin = false,
}: DashboardCardProps) {
  const content = (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{
        y: -6,
        boxShadow: isAdmin ? "0 15px 35px rgba(13, 148, 136, 0.15)" : "0 15px 35px rgba(13, 148, 136, 0.15)",
      }}
      className={`p-6 rounded-lg border transition-all cursor-pointer h-full ${
        isAdmin ? "bg-white border-teal-200 hover:border-teal-400" : "bg-white border-teal-200 hover:border-teal-400"
      }`}
    >
      <motion.div
        whileHover={{ scale: 1.15, rotate: -5 }}
        transition={{ type: "spring", stiffness: 400 }}
        className="text-teal-600 mb-3"
      >
        {icon}
      </motion.div>
      <h3 className="font-bold text-teal-900 mb-2">{title}</h3>
      <p className="text-sm text-teal-700">{description}</p>
    </motion.div>
  )

  return href ? (
    <Link href={href} className="block">
      {content}
    </Link>
  ) : (
    content
  )
}
