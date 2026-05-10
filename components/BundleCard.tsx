"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Star, Heart, ShoppingCart, Truck } from "lucide-react"
import { useCartStore, useWishlistStore, useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { Bundle } from "@/types"
import { useState } from "react"

interface BundleCardProps {
  bundle: Bundle
  index?: number
}

export function BundleCard({ bundle, index = 0 }: BundleCardProps) {
  const [addedToCart, setAddedToCart] = useState(false)
  const { addItem } = useCartStore()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isWishlisted } = useWishlistStore()
  const { isDarkMode } = useUIStore()

  const isLiked = isWishlisted(bundle.id)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: bundle.id,
      name: bundle.name,
      price: bundle.price,
      quantity: 1,
      image: bundle.image,
      type: "bundle",
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    if (isLiked) {
      removeFromWishlist(bundle.id)
    } else {
      addToWishlist(bundle.id)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Link href={`/bundle/${bundle.id}`}>
        <div
          className={cn(
            "rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer h-full flex flex-col",
            isDarkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-100"
          )}
        >
          {/* Image/Banner Area */}
          <div
            className={cn(
              "relative h-40 flex items-center justify-center text-6xl overflow-hidden",
              isDarkMode ? "bg-gray-700" : "bg-gradient-light"
            )}
          >
            <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              {bundle.image}
            </motion.div>

            {/* Discount Badge */}
            {bundle.discount > 0 && (
              <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm">
                -{bundle.discount}%
              </div>
            )}

            {/* Stock Badge */}
            {bundle.inStock ? (
              <div className="absolute bottom-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full font-semibold text-xs">
                In Stock
              </div>
            ) : (
              <div className="absolute bottom-3 left-3 bg-gray-500 text-white px-3 py-1 rounded-full font-semibold text-xs">
                Out of Stock
              </div>
            )}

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
                {bundle.name}
              </h3>
              <p className={cn("text-xs text-gray-500 mt-1 line-clamp-2")}>
                {bundle.products.length} items • {bundle.description}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={cn(
                    "transition-colors",
                    i < Math.floor(bundle.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  )}
                />
              ))}
              <span className={cn("text-xs font-bold ml-1", isDarkMode ? "text-white" : "text-gray-900")}>
                {bundle.rating}
              </span>
              <span className="text-xs text-gray-500">({bundle.reviews})</span>
            </div>

            {/* Delivery Info */}
            <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
              <Truck size={14} />
              Arrives in {bundle.deliveryDays} days
            </div>

            {/* Price Section */}
            <div className="mt-auto pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-baseline gap-2 mb-3">
                <span className={cn("text-lg font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                  ₹{bundle.price.toLocaleString()}
                </span>
                <span className="text-sm line-through text-gray-500">
                  ₹{bundle.originalPrice.toLocaleString()}
                </span>
              </div>

              {/* Buttons */}
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className={cn(
                    "flex-1 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2",
                    addedToCart
                      ? "bg-green-500 text-white"
                      : "bg-gradient-primary text-white hover:shadow-lg"
                  )}
                >
                  <ShoppingCart size={16} />
                  {addedToCart ? "Added!" : "Add"}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    "flex-1 py-2 rounded-lg font-medium transition-all",
                    isDarkMode
                      ? "bg-gray-700 text-white hover:bg-gray-600"
                      : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                  )}
                >
                  View
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
