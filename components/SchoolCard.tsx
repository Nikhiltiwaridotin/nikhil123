"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Star, Heart, Truck } from "lucide-react"
import { useWishlistStore, useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { School } from "@/types"

interface SchoolCardProps {
  school: School
  index?: number
}

export function SchoolCard({ school, index = 0 }: SchoolCardProps) {
  const { addItem, removeItem, isWishlisted } = useWishlistStore()
  const { isDarkMode } = useUIStore()
  const isLiked = isWishlisted(school.id)

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    if (isLiked) {
      removeItem(school.id)
    } else {
      addItem(school.id)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Link href={`/school/${school.id}`}>
        <div
          className={cn(
            "rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer h-full flex flex-col",
            isDarkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-100"
          )}
        >
          {/* School Logo Area */}
          <div
            className={cn(
              "py-8 text-center text-6xl relative overflow-hidden",
              isDarkMode ? "bg-gray-700" : "bg-gradient-light"
            )}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {school.logo}
            </motion.div>

            {/* Wishlist Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWishlist}
              className="absolute top-3 right-3 p-2 rounded-lg bg-white/80 backdrop-blur-sm shadow-md hover:bg-white transition-colors"
            >
              <Heart
                size={20}
                className={cn(
                  "transition-colors",
                  isLiked ? "fill-red-500 text-red-500" : "text-gray-400"
                )}
              />
            </motion.button>
          </div>

          {/* Content */}
          <div className="p-4 flex-1 flex flex-col gap-3">
            <div>
              <h3
                className={cn(
                  "font-bold text-lg line-clamp-2",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}
              >
                {school.name}
              </h3>
              <p className={cn("text-sm", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                {school.city}, {school.state}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2 py-2">
              <div className={cn("p-2 rounded-lg", isDarkMode ? "bg-gray-700" : "bg-gray-50")}>
                <p className="text-xs text-gray-500">Books</p>
                <p className={cn("font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                  {school.booksAvailable}
                </p>
              </div>
              <div className={cn("p-2 rounded-lg", isDarkMode ? "bg-gray-700" : "bg-gray-50")}>
                <p className="text-xs text-gray-500">Students</p>
                <p className={cn("font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                  {school.studentsCount / 1000}k+
                </p>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={cn(
                    "transition-colors",
                    i < Math.floor(school.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  )}
                />
              ))}
              <span className={cn("text-sm font-bold ml-1", isDarkMode ? "text-white" : "text-gray-900")}>
                {school.rating}
              </span>
            </div>

            {/* Delivery Badge */}
            <div className="flex items-center gap-1 text-sm text-green-600 font-medium">
              <Truck size={16} />
              2-Day Delivery
            </div>

            {/* Price and Button */}
            <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className={cn("text-sm text-gray-500 mb-2", isDarkMode ? "text-gray-400" : "")}>
                From ₹{school.minPrice.toLocaleString()}
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2 bg-gradient-primary text-white rounded-lg font-medium hover:shadow-lg transition-shadow"
              >
                Explore School
              </motion.button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
