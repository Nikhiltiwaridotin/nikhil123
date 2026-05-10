"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { BundleCard } from "@/components/BundleCard"
import { schools, bundles, classes } from "@/data/mock"
import { useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { useParams } from "next/navigation"
import { Star, Truck, Users, BookOpen } from "lucide-react"

export default function SchoolDetailPage() {
  const params = useParams()
  const schoolId = params.id as string
  const school = schools.find((s) => s.id === schoolId)
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null)
  const { isDarkMode } = useUIStore()

  if (!school) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold">School not found</h1>
        </div>
      </div>
    )
  }

  const filteredBundles = selectedClassId
    ? bundles.filter((b) => b.schoolId === schoolId && b.classId === selectedClassId)
    : bundles.filter((b) => b.schoolId === schoolId).slice(0, 6)

  return (
    <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white")}>
      {/* School Header */}
      <section className={cn(
        "py-16 px-4 border-b",
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
      )}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row gap-8 items-center"
          >
            {/* School Logo */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-8xl flex-shrink-0"
            >
              {school.logo}
            </motion.div>

            {/* School Info */}
            <div className="flex-1">
              <h1 className={cn(
                "text-4xl font-bold mb-2",
                isDarkMode ? "text-white" : "text-gray-900"
              )}>
                {school.name}
              </h1>
              <p className={cn(
                "text-lg mb-6",
                isDarkMode ? "text-gray-300" : "text-gray-600"
              )}>
                {school.city}, {school.state}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                <div className={cn(
                  "p-4 rounded-lg",
                  isDarkMode ? "bg-gray-700" : "bg-white border border-gray-200"
                )}>
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen size={20} className="text-primary" />
                    <span className="text-sm text-gray-500">Books</span>
                  </div>
                  <p className={cn("text-2xl font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                    {school.booksAvailable}
                  </p>
                </div>
                <div className={cn(
                  "p-4 rounded-lg",
                  isDarkMode ? "bg-gray-700" : "bg-white border border-gray-200"
                )}>
                  <div className="flex items-center gap-2 mb-2">
                    <Users size={20} className="text-primary" />
                    <span className="text-sm text-gray-500">Students</span>
                  </div>
                  <p className={cn("text-2xl font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                    {(school.studentsCount / 1000).toFixed(1)}k+
                  </p>
                </div>
                <div className={cn(
                  "p-4 rounded-lg",
                  isDarkMode ? "bg-gray-700" : "bg-white border border-gray-200"
                )}>
                  <div className="flex items-center gap-2 mb-2">
                    <Star size={20} className="text-yellow-400" />
                    <span className="text-sm text-gray-500">Rating</span>
                  </div>
                  <p className={cn("text-2xl font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                    {school.rating}
                  </p>
                </div>
              </div>

              {/* Delivery Badge */}
              <div className="flex items-center gap-2 text-green-600 font-medium">
                <Truck size={20} />
                2-Day Delivery Available
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Class Selection */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className={cn(
              "text-3xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Select Your Class
            </h2>
            <p className={cn(
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Choose a class to see available bundles and books
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3"
          >
            {classes.map((cls, i) => (
              <motion.button
                key={cls.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedClassId(cls.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  "p-4 rounded-lg border-2 transition-all font-semibold text-center",
                  selectedClassId === cls.id
                    ? "bg-gradient-primary text-white border-primary shadow-lg"
                    : isDarkMode
                      ? "bg-gray-800 border-gray-700 text-white hover:border-primary"
                      : "bg-white border-gray-200 text-gray-900 hover:border-primary"
                )}
              >
                <div className="text-lg mb-1">
                  {cls.number === 0 ? (cls.name === "Nursery" ? "🏫" : "🎓") : `${cls.number}`}
                </div>
                <div className="text-sm">{cls.name}</div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bundles Section */}
      {selectedClassId && (
        <section className={cn(
          "py-16 px-4",
          isDarkMode ? "bg-gray-800" : "bg-gray-50"
        )}>
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <h2 className={cn(
                "text-3xl font-bold mb-4",
                isDarkMode ? "text-white" : "text-gray-900"
              )}>
                Available Bundles
              </h2>
              <p className={cn(
                isDarkMode ? "text-gray-300" : "text-gray-600"
              )}>
                {filteredBundles.length} bundles available for this class
              </p>
            </motion.div>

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
                <div className="text-6xl mb-4">📦</div>
                <h3 className={cn("text-2xl font-bold mb-2", isDarkMode ? "text-white" : "text-gray-900")}>
                  No bundles available
                </h3>
                <p className={cn(isDarkMode ? "text-gray-300" : "text-gray-600")}>
                  Check back soon for new bundles
                </p>
              </motion.div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
