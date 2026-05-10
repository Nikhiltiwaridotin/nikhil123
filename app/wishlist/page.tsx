"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useWishlistStore, useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { Heart, X, ShoppingCart } from "lucide-react"
import { bundles } from "@/data/mock"
import { BundleCard } from "@/components/BundleCard"

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore()
  const { isDarkMode } = useUIStore()

  const wishlistedBundles = bundles.filter((b) => items.includes(b.id))

  return (
    <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white")}>
      {/* Header */}
      <section className={cn(
        "py-12 px-4 border-b",
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
      )}>
        <div className="max-w-7xl mx-auto">
          <h1 className={cn(
            "text-4xl font-bold",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            My Wishlist
          </h1>
          <p className={cn(
            "text-lg mt-2",
            isDarkMode ? "text-gray-300" : "text-gray-600"
          )}>
            {wishlistedBundles.length} {wishlistedBundles.length === 1 ? "item" : "items"} saved
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto py-12 px-4">
        {wishlistedBundles.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {wishlistedBundles.map((bundle, i) => (
              <div key={bundle.id} className="relative">
                <BundleCard bundle={bundle} index={i} />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeItem(bundle.id)}
                  className="absolute top-4 right-4 z-10 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <X size={20} />
                </motion.button>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <Heart size={80} className="text-gray-300 mx-auto mb-4" />
            <h2 className={cn(
              "text-2xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Your wishlist is empty
            </h2>
            <p className={cn(
              "mb-8",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Add some bundles to your wishlist to save them for later
            </p>
            <Link href="/schools">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all"
              >
                Start Shopping
              </motion.button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  )
}
