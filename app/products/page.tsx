"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { BundleCard } from "@/components/BundleCard"
import { bundles } from "@/data/mock"
import { useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { Search, Filter } from "lucide-react"

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("price")
  const { isDarkMode } = useUIStore()

  const filteredBundles = bundles
    .filter((bundle) =>
      bundle.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "price") return a.price - b.price
      if (sortBy === "rating") return b.rating - a.rating
      if (sortBy === "discount") return b.discount - a.discount
      return 0
    })

  return (
    <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white")}>
      {/* Header */}
      <section className={cn(
        "py-12 px-4 border-b",
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
      )}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className={cn(
              "text-4xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              All Products & Bundles
            </h1>
            <p className={cn(
              "text-lg",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Complete school bundles and supplies
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4 sticky top-32 z-40 backdrop-blur-sm bg-opacity-95" style={{
        backgroundColor: isDarkMode ? "rgba(17, 24, 39, 0.95)" : "rgba(255, 255, 255, 0.95)"
      }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search bundles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                  "w-full pl-10 pr-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all",
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                    : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                )}
              />
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={cn(
                  "px-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all appearance-none cursor-pointer",
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white"
                    : "bg-white border-gray-200 text-gray-900"
                )}
              >
                <option value="price">Price: Low to High</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Biggest Discount</option>
              </select>
              <Filter size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {filteredBundles.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredBundles.map((bundle, i) => (
                <BundleCard key={bundle.id} bundle={bundle} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className={cn("text-2xl font-bold mb-2", isDarkMode ? "text-white" : "text-gray-900")}>
                No products found
              </h3>
              <p className={cn(isDarkMode ? "text-gray-300" : "text-gray-600")}>
                Try adjusting your search
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}
