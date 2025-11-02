"use client"
import { motion } from "framer-motion"
import { Bus, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { NotificationCenter } from "@/components/notification-center"

export function AnimatedHeader() {
  const { user, logout } = useAuth()
  const router = useRouter()

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white border-b border-teal-200 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-2"
        >
          <Bus className="w-8 h-8 text-teal-600" />
          <h1 className="text-2xl font-bold text-teal-900">BusHub</h1>
        </motion.div>

        {user && (
          <div className="flex items-center gap-4">
            <NotificationCenter />
            <div className="flex items-center gap-3 pl-4 border-l border-teal-200">
              <div className="text-right">
                <p className="text-sm font-medium text-teal-900">{user.name}</p>
                <p className="text-xs text-teal-600 capitalize">{user.role}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  logout()
                  router.push("/login")
                }}
                className="p-2 hover:bg-teal-100 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5 text-teal-600" />
              </motion.button>
            </div>
          </div>
        )}
      </div>
    </motion.header>
  )
}
