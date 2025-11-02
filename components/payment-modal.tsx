"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, CreditCard, Zap } from "lucide-react"
import { useState } from "react"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  amount: number
  ticketDetails: string
}

export function PaymentModal({ isOpen, onClose, amount, ticketDetails }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Secure Payment</h2>
              <motion.button
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="text-white"
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Amount Display */}
              <motion.div
                className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-4 border-2 border-teal-200"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <p className="text-sm text-teal-700 mb-2">Amount to Pay</p>
                <p className="text-4xl font-bold text-teal-900">₹{amount}</p>
                <p className="text-sm text-teal-600 mt-2">{ticketDetails}</p>
              </motion.div>

              {/* Payment Methods */}
              <div className="space-y-3">
                <p className="text-sm font-semibold text-gray-700">Select Payment Method</p>

                {[
                  { id: "card", label: "Credit/Debit Card", icon: CreditCard },
                  { id: "upi", label: "UPI", icon: Zap },
                ].map((method, index) => (
                  <motion.button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id as "card" | "upi")}
                    className={`w-full p-4 border-2 rounded-lg flex items-center gap-3 transition-all ${
                      paymentMethod === method.id
                        ? "border-teal-600 bg-teal-50"
                        : "border-gray-200 hover:border-teal-300"
                    }`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ x: 4 }}
                  >
                    <method.icon
                      className={`w-5 h-5 ${paymentMethod === method.id ? "text-teal-600" : "text-gray-400"}`}
                    />
                    <span className={`font-medium ${paymentMethod === method.id ? "text-teal-900" : "text-gray-700"}`}>
                      {method.label}
                    </span>
                  </motion.button>
                ))}
              </div>

              {/* Payment Details (conditionally shown) */}
              {paymentMethod && (
                <motion.div
                  className="space-y-3 p-4 bg-gray-50 rounded-lg"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                >
                  {paymentMethod === "card" && (
                    <>
                      <input
                        type="text"
                        placeholder="Card Number"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600"
                        />
                        <input
                          type="text"
                          placeholder="CVV"
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600"
                        />
                      </div>
                    </>
                  )}
                  {paymentMethod === "upi" && (
                    <input
                      type="text"
                      placeholder="UPI ID (e.g., user@bank)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600"
                    />
                  )}
                </motion.div>
              )}

              {/* Pay Button */}
              <motion.button
                onClick={handlePayment}
                disabled={!paymentMethod || isProcessing}
                className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                  paymentMethod && !isProcessing
                    ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white hover:shadow-lg"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
                whileHover={paymentMethod ? { scale: 1.02 } : {}}
                whileTap={paymentMethod ? { scale: 0.98 } : {}}
              >
                {isProcessing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    Pay ₹{amount}
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
