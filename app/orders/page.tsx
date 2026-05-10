"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useAuthStore, useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { Package, ClipboardList } from "lucide-react"

export default function OrdersPage() {
  const { isLoggedIn, user } = useAuthStore()
  const { isDarkMode } = useUIStore()

  // Get orders from localStorage
  const orders = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key?.startsWith("order-")) {
      orders.push(JSON.parse(localStorage.getItem(key) || "{}"))
    }
  }

  if (!isLoggedIn) {
    return (
      <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white", "min-h-screen flex items-center justify-center")}>
        <div className="text-center">
          <div className="text-6xl mb-4">🔐</div>
          <h1 className={cn(
            "text-2xl font-bold mb-4",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Please log in to view orders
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
            My Orders
          </h1>
          <p className={cn(
            "text-lg mt-2",
            isDarkMode ? "text-gray-300" : "text-gray-600"
          )}>
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto py-12 px-4">
        {orders.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {orders.map((order: any, i: number) => (
              <motion.div
                key={order.orderId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "p-6 rounded-xl border-2",
                  isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className={cn(
                      "text-lg font-bold mb-1",
                      isDarkMode ? "text-white" : "text-gray-900"
                    )}>
                      Order #{order.orderId}
                    </h3>
                    <p className={cn(
                      "text-sm",
                      isDarkMode ? "text-gray-400" : "text-gray-500"
                    )}>
                      {new Date(order.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "text-2xl font-bold",
                      isDarkMode ? "text-white" : "text-gray-900"
                    )}>
                      ₹{order.total.toLocaleString()}
                    </p>
                    <span className="inline-block px-3 py-1 rounded-full bg-green-500 text-white text-xs font-bold">
                      Confirmed
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className={cn("text-xs", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                      Items
                    </p>
                    <p className={cn("font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                      {order.items.length}
                    </p>
                  </div>
                  <div>
                    <p className={cn("text-xs", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                      Status
                    </p>
                    <p className={cn("font-bold text-green-500")}>
                      Processing
                    </p>
                  </div>
                  <div>
                    <p className={cn("text-xs", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                      Delivery
                    </p>
                    <p className={cn("font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                      2 days
                    </p>
                  </div>
                  <div>
                    <p className={cn("text-xs", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                      Tracking
                    </p>
                    <Link href={`/order-success/${order.orderId}`} className="text-primary font-bold hover:underline">
                      View
                    </Link>
                  </div>
                </div>

                <Link href={`/order-success/${order.orderId}`}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-2 bg-gradient-primary text-white rounded-lg font-medium hover:shadow-lg transition-all"
                  >
                    Track Order
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <Package size={80} className="text-gray-300 mx-auto mb-4" />
            <h2 className={cn(
              "text-2xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              No orders yet
            </h2>
            <p className={cn(
              "mb-8",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Start shopping to place your first order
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
