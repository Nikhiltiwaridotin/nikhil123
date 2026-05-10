"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useParams } from "next/navigation"
import { useRouter } from "next/navigation"
import { bundles, reviews } from "@/data/mock"
import { useCartStore, useWishlistStore, useUIStore } from "@/store"
import { cn, formatPrice } from "@/lib/utils"
import { showToast } from "@/components/Toast"
import { Star, ShoppingCart, Heart, Truck, Package, Shield } from "lucide-react"

export default function BundleDetailPage() {
  const params = useParams()
  const router = useRouter()
  const bundleId = params.id as string
  const bundle = bundles.find((b) => b.id === bundleId)
  const { addItem } = useCartStore()
  const { isWishlisted, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlistStore()
  const { isDarkMode } = useUIStore()
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)

  if (!bundle) {
    return (
      <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white", "min-h-screen flex items-center justify-center")}>
        <div className="text-center">
          <div className="text-6xl mb-4">📦</div>
          <h1 className={cn(
            "text-2xl font-bold mb-4",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Bundle not found
          </h1>
          <button
            onClick={() => router.push("/products")}
            className="px-8 py-3 bg-gradient-primary text-white rounded-lg font-bold mt-4"
          >
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  const handleAddToCart = async () => {
    setIsAdding(true)
    await new Promise((resolve) => setTimeout(resolve, 600))
    addItem({
      id: bundle.id,
      name: bundle.name,
      price: bundle.price,
      quantity,
      image: bundle.image,
      type: "bundle",
    })
    showToast(`Added ${quantity} to cart! 🛒`, "success")
    setIsAdding(false)
  }

  const isWishlisted_ = isWishlisted(bundle.id)

  const handleWishlist = () => {
    if (isWishlisted_) {
      removeFromWishlist(bundle.id)
      showToast("Removed from wishlist", "info")
    } else {
      addToWishlist(bundle.id)
      showToast("Added to wishlist ❤️", "success")
    }
  }

  return (
    <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white")}>
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <button
          onClick={() => router.back()}
          className={cn(
            "text-lg font-semibold hover:opacity-70 transition-opacity",
            isDarkMode ? "text-gray-300" : "text-gray-600"
          )}
        >
          ← Back
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
              "flex items-center justify-center p-12 rounded-2xl min-h-96",
              isDarkMode ? "bg-gray-800" : "bg-gray-100"
            )}
          >
            <div className="text-9xl animate-pulse">{bundle.image}</div>
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            {/* Header */}
            <div>
              <h1 className={cn(
                "text-4xl font-bold mb-4",
                isDarkMode ? "text-white" : "text-gray-900"
              )}>
                {bundle.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(bundle.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                    />
                  ))}
                </div>
                <span className={cn(
                  "font-semibold",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  {bundle.rating} ({bundle.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-end gap-3 mb-2">
                  <span className="text-4xl font-bold text-primary">
                    {formatPrice(bundle.price)}
                  </span>
                  <span className={cn(
                    "text-xl line-through",
                    isDarkMode ? "text-gray-400" : "text-gray-400"
                  )}>
                    {formatPrice(bundle.originalPrice)}
                  </span>
                  <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-bold">
                    {Math.round(((bundle.originalPrice - bundle.price) / bundle.originalPrice) * 100)}% OFF
                  </span>
                </div>
                <p className={cn(
                  "text-sm",
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                )}>
                  Save {formatPrice(bundle.originalPrice - bundle.price)}
                </p>
              </div>

              {/* Description */}
              <p className={cn(
                "text-lg mb-8",
                isDarkMode ? "text-gray-300" : "text-gray-600"
              )}>
                {bundle.description}
              </p>

              {/* Bundle Contents */}
              <div className="mb-8">
                <h3 className={cn(
                  "text-xl font-bold mb-4",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  What's Included
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {bundle.products.map((product) => (
                    <div
                      key={product}
                      className={cn(
                        "p-3 rounded-lg flex items-center gap-2",
                        isDarkMode ? "bg-gray-800" : "bg-gray-100"
                      )}
                    >
                      <span>✓</span>
                      <span className={isDarkMode ? "text-gray-300" : "text-gray-600"}>
                        {product}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Truck, label: "2-Day", text: "Fast Delivery" },
                  { icon: Package, label: "In", text: "Stock" },
                  { icon: Shield, label: "100%", text: "Authentic" },
                ].map((feature, i) => (
                  <div key={i} className={cn(
                    "p-3 rounded-lg text-center",
                    isDarkMode ? "bg-gray-800" : "bg-gray-100"
                  )}>
                    <feature.icon size={20} className="text-primary mx-auto mb-2" />
                    <p className={cn(
                      "text-sm font-semibold",
                      isDarkMode ? "text-white" : "text-gray-900"
                    )}>
                      {feature.label}
                    </p>
                    <p className={cn(
                      "text-xs",
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    )}>
                      {feature.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className={cn(
                  "font-semibold",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  Quantity:
                </span>
                <div className={cn(
                  "flex items-center gap-3 px-4 py-2 rounded-lg",
                  isDarkMode ? "bg-gray-800" : "bg-gray-100"
                )}>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-primary font-bold text-lg"
                  >
                    −
                  </button>
                  <span className={cn(
                    "w-8 text-center font-bold",
                    isDarkMode ? "text-white" : "text-gray-900"
                  )}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-primary font-bold text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart & Wishlist */}
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isAdding}
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={20} />
                  {isAdding ? "Adding..." : "Add to Cart"}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleWishlist}
                  className={cn(
                    "px-6 py-4 rounded-lg font-bold transition-all",
                    isWishlisted_
                      ? "bg-red-500 text-white"
                      : isDarkMode
                        ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  <Heart size={20} fill={isWishlisted_ ? "currentColor" : "none"} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Reviews */}
        {reviews.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-20 pt-12 border-t"
          >
            <h2 className={cn(
              "text-3xl font-bold mb-8",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Customer Reviews
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    "p-6 rounded-xl",
                    isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
                  )}
                >
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        size={16}
                        className={j < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                      />
                    ))}
                  </div>
                  <p className={cn(
                    "mb-3",
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  )}>
                    {review.comment}
                  </p>
                  <p className={cn(
                    "text-sm font-semibold",
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  )}>
                    {review.userName}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
