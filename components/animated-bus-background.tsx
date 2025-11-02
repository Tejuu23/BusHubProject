"use client"

import { motion } from "framer-motion"

export function AnimatedBusBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
      {/* Multiple buses moving in different patterns */}
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          className="absolute text-6xl"
          initial={{ x: -200, y: index * 120 }}
          animate={{
            x: typeof window !== "undefined" ? window.innerWidth + 200 : 1000,
          }}
          transition={{
            duration: 20 + index * 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: index * 2,
          }}
        >
          🚌
        </motion.div>
      ))}

      {/* Diagonal moving buses */}
      {[0, 1].map((index) => (
        <motion.div
          key={`diagonal-${index}`}
          className="absolute text-5xl"
          initial={{ x: -100, y: 300 + index * 150 }}
          animate={{
            x: typeof window !== "undefined" ? window.innerWidth + 100 : 1000,
            y: 250 + index * 150,
          }}
          transition={{
            duration: 25 + index * 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: index * 3,
          }}
        >
          🚌
        </motion.div>
      ))}
    </div>
  )
}
