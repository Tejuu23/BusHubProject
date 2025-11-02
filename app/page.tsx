"use client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Bus, MapPin, Calendar, Users, QrCode, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { AnimatedHeader } from "@/components/animated-header"
import { AnimatedFeatureCard } from "@/components/animated-feature-card"
import { AnimatedDashboardCard } from "@/components/animated-dashboard-card"
import { AnimatedBusBackground } from "@/components/animated-bus-background"
import { PaymentModal } from "@/components/payment-modal"
import { motion } from "framer-motion"
import { useState } from "react"

export default function Home() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [paymentOpen, setPaymentOpen] = useState(false)

  // If not logged in, show login/signup options
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-cyan-900 relative overflow-hidden">
        <AnimatedBusBackground />

        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-white/10 backdrop-blur-md border-b border-teal-400/30"
        >
          <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-3"
            >
              <motion.div
                animate={{ rotate: [0, -5, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                <Bus className="w-10 h-10 text-cyan-300" />
              </motion.div>
              <div>
                <h1 className="text-3xl font-bold text-white">BusHub</h1>
                <p className="text-cyan-200">Smart Bus Management System</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex gap-4"
            >
              <Link href="/login">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-teal-500 hover:bg-teal-600 text-white">Login</Button>
                </motion.div>
              </Link>
              <Link href="/signup">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">Sign Up</Button>
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </motion.header>

        <section className="max-w-7xl mx-auto px-4 py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl font-bold text-white mb-4 text-balance"
            >
              Your Journey, Our Priority
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl text-cyan-100 mb-8"
            >
              Book tickets, track buses in real-time, and manage your travel with ease
            </motion.p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-4 gap-6 mt-16"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.6,
                },
              },
            }}
          >
            <AnimatedFeatureCard
              icon={<Calendar className="w-8 h-8 text-cyan-300" />}
              title="Easy Booking"
              description="Book your tickets in seconds with our intuitive interface"
              delay={0}
            />
            <AnimatedFeatureCard
              icon={<QrCode className="w-8 h-8 text-cyan-300" />}
              title="QR Passes"
              description="Digital passes for daily travelers with QR code scanning"
              delay={0.1}
            />
            <AnimatedFeatureCard
              icon={<MapPin className="w-8 h-8 text-cyan-300" />}
              title="Real-time Tracking"
              description="Track your bus location and arrival time in real-time"
              delay={0.2}
            />
            <AnimatedFeatureCard
              icon={<Calendar className="w-8 h-8 text-cyan-300" />}
              title="Live Notifications"
              description="Get instant updates on bookings, arrivals, and schedule changes"
              delay={0.3}
            />
          </motion.div>
        </section>

        <PaymentModal
          isOpen={paymentOpen}
          onClose={() => setPaymentOpen(false)}
          amount={150}
          ticketDetails="City Center to Airport - Jan 20, 2025 at 6:00 AM"
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-50 relative overflow-hidden">
      <AnimatedBusBackground />
      <AnimatedHeader />

      {/* Role-based Navigation */}
      {user.role === "passenger" && <PassengerDashboard onOpenPayment={() => setPaymentOpen(true)} />}
      {user.role === "driver" && <DriverDashboard />}
      {user.role === "admin" && <AdminDashboard />}

      <PaymentModal
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        amount={150}
        ticketDetails="City Center to Airport - Jan 20, 2025"
      />
    </div>
  )
}

function PassengerDashboard({ onOpenPayment }: { onOpenPayment: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 py-8 relative z-10"
    >
      <motion.div
        className="grid md:grid-cols-4 gap-6 mb-8"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        <AnimatedDashboardCard
          href="/booking"
          icon={<MapPin className="w-8 h-8" />}
          title="Book Ticket"
          description="Search and book your next journey"
        />
        <AnimatedDashboardCard
          href="/my-bookings"
          icon={<Calendar className="w-8 h-8" />}
          title="My Bookings"
          description="View and manage your tickets"
        />
        <AnimatedDashboardCard
          href="/qr-pass"
          icon={<QrCode className="w-8 h-8" />}
          title="QR Pass"
          description="Generate and manage your QR pass"
        />
        <AnimatedDashboardCard
          href="/tracking"
          icon={<MapPin className="w-8 h-8" />}
          title="Track Bus"
          description="Real-time bus location tracking"
        />
      </motion.div>

      {/* Quick Payment Option */}
      <motion.div
        className="bg-white/80 backdrop-blur rounded-xl border border-teal-200 p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-teal-900">Quick Booking</h3>
            <p className="text-teal-600">Pay online and get instant confirmation</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenPayment}
            className="px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg"
          >
            Book & Pay
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

function DriverDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 py-8 relative z-10"
    >
      <motion.div
        className="grid md:grid-cols-3 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        <AnimatedDashboardCard
          href="/driver"
          icon={<Bus className="w-8 h-8" />}
          title="My Route"
          description="Route 101: City Center → Airport"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ y: -6 }}
          className="bg-white p-6 rounded-lg border border-cyan-200"
        >
          <Users className="w-8 h-8 text-cyan-600 mb-3" />
          <h3 className="font-bold text-cyan-900 mb-2">Passengers Today</h3>
          <p className="text-sm text-cyan-700 mb-4">45 passengers booked</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white rounded-md py-2 transition-colors"
          >
            View List
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ y: -6 }}
          className="bg-white p-6 rounded-lg border border-cyan-200"
        >
          <Calendar className="w-8 h-8 text-cyan-600 mb-3" />
          <h3 className="font-bold text-cyan-900 mb-2">Schedule</h3>
          <p className="text-sm text-cyan-700 mb-4">5 trips scheduled today</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white rounded-md py-2 transition-colors"
          >
            View Schedule
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function AdminDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 py-8 relative z-10"
    >
      <motion.div
        className="grid md:grid-cols-4 gap-6 mb-8"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.08,
            },
          },
        }}
      >
        {[
          { icon: Bus, label: "Total Buses", value: "24" },
          { icon: MapPin, label: "Active Routes", value: "12" },
          { icon: Users, label: "Total Drivers", value: "18" },
          { icon: Calendar, label: "Today's Bookings", value: "342" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="bg-white p-6 rounded-lg border border-teal-200"
          >
            <stat.icon className="w-8 h-8 text-teal-600 mb-3" />
            <h3 className="text-sm font-medium text-teal-700">{stat.label}</h3>
            <p className="text-3xl font-bold text-teal-900">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="grid md:grid-cols-2 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
              delayChildren: 0.4,
            },
          },
        }}
      >
        <AnimatedDashboardCard
          href="/admin/buses"
          icon={<Bus className="w-8 h-8" />}
          title="Manage Buses"
          description="Add, edit, and manage bus fleet"
          isAdmin
        />
        <AnimatedDashboardCard
          href="/admin/routes"
          icon={<MapPin className="w-8 h-8" />}
          title="Manage Routes"
          description="Create and manage bus routes"
          isAdmin
        />
        <AnimatedDashboardCard
          href="/admin/drivers"
          icon={<Users className="w-8 h-8" />}
          title="Manage Drivers"
          description="Assign drivers and manage schedules"
          isAdmin
        />
        <AnimatedDashboardCard
          href="/admin/maintenance"
          icon={<BarChart3 className="w-8 h-8" />}
          title="Maintenance Tracking"
          description="Track vehicle maintenance records"
          isAdmin
        />
      </motion.div>
    </motion.div>
  )
}
