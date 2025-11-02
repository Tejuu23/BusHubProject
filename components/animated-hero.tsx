"use client"
import { motion } from "framer-motion"

export function AnimatedHero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-4 py-16"
    >
      <motion.div variants={itemVariants} className="text-center mb-16">
        <motion.h2
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-teal-900 mb-4"
        >
          Your Journey, Our Priority
        </motion.h2>
        <motion.p variants={itemVariants} className="text-lg text-teal-700 mb-8">
          Book tickets, track buses in real-time, and manage your travel with ease
        </motion.p>
      </motion.div>

      <motion.div className="grid md:grid-cols-4 gap-6 mt-16" variants={containerVariants}>
        {[0, 1, 2, 3].map((i) => (
          <motion.div key={i} variants={itemVariants} />
        ))}
      </motion.div>
    </motion.section>
  )
}
