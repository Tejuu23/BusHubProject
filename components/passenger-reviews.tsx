"use client"

import { motion } from "framer-motion"
import { Star, ThumbsUp } from "lucide-react"
import { useState } from "react"

interface Review {
  id: string
  passenger: string
  rating: number
  comment: string
  date: string
  route: string
  helpful: number
}

export function PassengerReviews() {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "1",
      passenger: "Rajesh Kumar",
      rating: 5,
      comment: "Excellent service! On time, clean bus, and courteous driver.",
      date: "2025-01-15",
      route: "Route 101: City Center → Airport",
      helpful: 24,
    },
    {
      id: "2",
      passenger: "Priya Singh",
      rating: 4,
      comment: "Good experience overall. Could use better WiFi connectivity.",
      date: "2025-01-14",
      route: "Route 102: Station → Mall",
      helpful: 18,
    },
    {
      id: "3",
      passenger: "Amit Patel",
      rating: 5,
      comment: "Punctual, comfortable seats, and A/C working perfectly!",
      date: "2025-01-13",
      route: "Route 101: City Center → Airport",
      helpful: 31,
    },
  ])

  const [newReview, setNewReview] = useState({
    rating: 0,
    comment: "",
  })

  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

  const handleSubmitReview = () => {
    if (newReview.rating > 0 && newReview.comment.trim()) {
      const review: Review = {
        id: String(reviews.length + 1),
        passenger: "You",
        rating: newReview.rating,
        comment: newReview.comment,
        date: new Date().toISOString().split("T")[0],
        route: "Your Route",
        helpful: 0,
      }
      setReviews([review, ...reviews])
      setNewReview({ rating: 0, comment: "" })
    }
  }

  return (
    <div className="space-y-8">
      {/* Rating Summary */}
      <motion.div
        className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl border border-teal-200 p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-teal-900 mb-2">Overall Rating</h3>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(avgRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-3xl font-bold text-teal-900">{avgRating.toFixed(1)}</span>
              <span className="text-gray-600">({reviews.length} reviews)</span>
            </div>
          </div>
          <motion.div
            className="text-6xl font-bold text-teal-200 opacity-20"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            ⭐
          </motion.div>
        </div>
      </motion.div>

      {/* Write Review */}
      <motion.div
        className="bg-white rounded-xl border border-teal-200 p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="text-xl font-bold text-teal-900 mb-4">Share Your Experience</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                  key={star}
                  onClick={() => setNewReview({ ...newReview, rating: star })}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="transition-transform"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= newReview.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
            <textarea
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
              placeholder="Share your experience with this bus service..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 resize-none"
              rows={4}
            />
          </div>

          <motion.button
            onClick={handleSubmitReview}
            disabled={newReview.rating === 0 || !newReview.comment.trim()}
            className="w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Submit Review
          </motion.button>
        </div>
      </motion.div>

      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-teal-900">Recent Reviews ({reviews.length})</h3>
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            className="bg-white rounded-xl border border-teal-200 p-6 hover:shadow-lg transition-shadow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -2 }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-bold text-teal-900">{review.passenger}</h4>
                <p className="text-sm text-gray-600">{review.route}</p>
                <p className="text-xs text-gray-500 mt-1">{review.date}</p>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
            </div>

            <p className="text-gray-700 mb-3">{review.comment}</p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-sm text-teal-600 hover:text-teal-700 font-medium"
            >
              <ThumbsUp className="w-4 h-4" />
              Helpful ({review.helpful})
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
