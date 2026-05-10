"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuthStore, useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { User, Mail, Phone, LogOut, Edit2 } from "lucide-react"
import { useState } from "react"

export default function ProfilePage() {
  const router = useRouter()
  const { user, isLoggedIn, logout } = useAuthStore()
  const { isDarkMode } = useUIStore()
  const [isEditing, setIsEditing] = useState(false)

  if (!isLoggedIn || !user) {
    return (
      <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white", "min-h-screen flex items-center justify-center")}>
        <div className="text-center">
          <div className="text-6xl mb-4">🔐</div>
          <h1 className={cn(
            "text-2xl font-bold mb-4",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Please log in to view profile
          </h1>
          <Link href="/login">
            <button className="px-8 py-3 bg-gradient-primary text-white rounded-lg font-bold mt-4">
              Sign In
            </button>
          </Link>
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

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
            My Profile
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "p-8 rounded-2xl h-fit",
              isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
            )}
          >
            <div className="text-center mb-6">
              <div className="text-6xl mb-4 inline-block p-4 rounded-full bg-gradient-primary/10">
                👤
              </div>
              <h2 className={cn(
                "text-2xl font-bold mb-1",
                isDarkMode ? "text-white" : "text-gray-900"
              )}>
                {user.name}
              </h2>
              <p className={cn(
                "text-sm",
                isDarkMode ? "text-gray-400" : "text-gray-500"
              )}>
                Member since{" "}
                {new Date(user.createdAt).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                })}
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div className={cn(
                "p-4 rounded-lg",
                isDarkMode ? "bg-gray-700" : "bg-gray-50"
              )}>
                <div className="flex items-center gap-2 mb-2">
                  <Mail size={18} className="text-primary" />
                  <p className={cn("text-xs", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                    Email
                  </p>
                </div>
                <p className={cn("font-semibold break-all", isDarkMode ? "text-white" : "text-gray-900")}>
                  {user.email}
                </p>
              </div>

              <div className={cn(
                "p-4 rounded-lg",
                isDarkMode ? "bg-gray-700" : "bg-gray-50"
              )}>
                <div className="flex items-center gap-2 mb-2">
                  <Phone size={18} className="text-primary" />
                  <p className={cn("text-xs", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                    Phone
                  </p>
                </div>
                <p className={cn("font-semibold", isDarkMode ? "text-white" : "text-gray-900")}>
                  {user.phone || "Not provided"}
                </p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogout}
              className="w-full py-3 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
            >
              <LogOut size={20} />
              Logout
            </motion.button>
          </motion.div>

          {/* Profile Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Account Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className={cn(
                "p-8 rounded-2xl",
                isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
              )}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className={cn(
                  "text-2xl font-bold",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  Account Settings
                </h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEditing(!isEditing)}
                  className="p-2 hover:bg-gray-700 dark:hover:bg-gray-700 rounded transition-colors"
                >
                  <Edit2 size={20} className="text-primary" />
                </motion.button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className={cn(
                    "text-sm font-medium mb-2",
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  )}>
                    Full Name
                  </p>
                  <p className={cn(
                    "text-lg font-semibold",
                    isDarkMode ? "text-white" : "text-gray-900"
                  )}>
                    {user.name}
                  </p>
                </div>
                <div>
                  <p className={cn(
                    "text-sm font-medium mb-2",
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  )}>
                    Email Address
                  </p>
                  <p className={cn(
                    "text-lg font-semibold",
                    isDarkMode ? "text-white" : "text-gray-900"
                  )}>
                    {user.email}
                  </p>
                </div>
                <div>
                  <p className={cn(
                    "text-sm font-medium mb-2",
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  )}>
                    Phone Number
                  </p>
                  <p className={cn(
                    "text-lg font-semibold",
                    isDarkMode ? "text-white" : "text-gray-900"
                  )}>
                    {user.phone || "Not provided"}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={cn(
                "p-8 rounded-2xl",
                isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
              )}
            >
              <h3 className={cn(
                "text-2xl font-bold mb-6",
                isDarkMode ? "text-white" : "text-gray-900"
              )}>
                Quick Links
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "My Orders", href: "/orders", icon: "📦" },
                  { title: "My Wishlist", href: "/wishlist", icon: "❤️" },
                  { title: "View Schools", href: "/schools", icon: "🏫" },
                  { title: "Contact Support", href: "/contact", icon: "💬" },
                ].map((link, i) => (
                  <Link key={i} href={link.href}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        "w-full p-4 rounded-lg text-left font-semibold transition-all flex items-center gap-3",
                        isDarkMode
                          ? "bg-gray-700 text-white hover:bg-gray-600"
                          : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                      )}
                    >
                      <span className="text-2xl">{link.icon}</span>
                      {link.title}
                    </motion.button>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
