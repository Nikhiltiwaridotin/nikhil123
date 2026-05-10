"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useUIStore } from "@/store"
import { cn, formatPrice, getDeliveryDate } from "@/lib/utils"
import { CheckCircle2, Truck, MapPin, Phone } from "lucide-react"

export default function OrderSuccessPage() {
  const params = useParams()
  const orderId = params.id as string
  const { isDarkMode } = useUIStore()

  // Get order from localStorage
  const order = localStorage.getItem(`order-${orderId}`)
    ? JSON.parse(localStorage.getItem(`order-${orderId}`) || "{}")
    : null

  if (!order) {
    return (
      <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white", "min-h-screen flex items-center justify-center")}>
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className={cn(
            "text-2xl font-bold mb-4",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Order not found
          </h1>
        </div>
      </div>
    )
  }

  const deliveryDate = getDeliveryDate(2)

  return (
    <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white", "min-h-screen pt-32 pb-12 px-4")}>
      <div className="max-w-3xl mx-auto">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 15,
          }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
          >
            <CheckCircle2 size={120} className="text-green-500 mx-auto" />
          </motion.div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-12"
        >
          <h1 className={cn(
            "text-4xl font-bold mb-4",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Order Placed Successfully! 🎉
          </h1>
          <p className={cn(
            "text-xl mb-2",
            isDarkMode ? "text-gray-300" : "text-gray-600"
          )}>
            Your order has been confirmed and is being prepared
          </p>
          <p className={cn(
            "text-lg",
            isDarkMode ? "text-gray-400" : "text-gray-500"
          )}>
            Order ID: <span className="font-bold text-primary">{orderId}</span>
          </p>
        </motion.div>

        {/* Delivery Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className={cn(
            "p-8 rounded-2xl mb-8 border-2",
            isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
          )}
        >
          <h2 className={cn(
            "text-2xl font-bold mb-8",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Delivery Timeline
          </h2>

          <div className="space-y-6">
            {[
              { status: "✓ Order Confirmed", time: "Just now", done: true },
              { status: "📦 Processing", time: "Within 2 hours", done: false },
              { status: "🚚 Out for Delivery", time: "Tomorrow", done: false },
              { status: "🏠 Delivered", time: deliveryDate, done: false },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="flex gap-4"
              >
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-xl",
                  item.done
                    ? "bg-green-500 text-white"
                    : isDarkMode
                      ? "bg-gray-700 text-gray-300"
                      : "bg-gray-200 text-gray-500"
                )}>
                  {item.status.split(" ")[0]}
                </div>
                <div className="flex-1 pt-1">
                  <p className={cn(
                    "font-bold",
                    isDarkMode ? "text-white" : "text-gray-900"
                  )}>
                    {item.status.split(" ").slice(1).join(" ")}
                  </p>
                  <p className={cn(
                    "text-sm",
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  )}>
                    {item.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Delivery Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className={cn(
            "p-8 rounded-2xl mb-8 border-2",
            isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
          )}
        >
          <h2 className={cn(
            "text-2xl font-bold mb-6 flex items-center gap-2",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            <MapPin size={28} />
            Delivery Address
          </h2>

          <div className={cn(
            "p-4 rounded-lg",
            isDarkMode ? "bg-gray-700" : "bg-gray-50"
          )}>
            <p className={cn(
              "font-bold text-lg mb-2",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              {order.address.fullName}
            </p>
            <p className={cn(
              "mb-2",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              {order.address.address}
            </p>
            <p className={cn(
              "mb-4",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              {order.address.city} - {order.address.pincode}
            </p>
            <div className="flex gap-4 text-sm">
              <a href={`tel:${order.address.phone}`} className="text-primary font-medium">
                📞 {order.address.phone}
              </a>
            </div>
          </div>
        </motion.div>

        {/* Order Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className={cn(
            "p-8 rounded-2xl mb-8 border-2",
            isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
          )}
        >
          <h2 className={cn(
            "text-2xl font-bold mb-6",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Order Items
          </h2>

          <div className="space-y-4">
            {order.items.map((item: any, i: number) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="flex gap-4 pb-4 border-b border-gray-700 dark:border-gray-700 last:border-0"
              >
                <div className="text-4xl flex-shrink-0">{item.image}</div>
                <div className="flex-1">
                  <p className={cn(
                    "font-bold mb-1",
                    isDarkMode ? "text-white" : "text-gray-900"
                  )}>
                    {item.name}
                  </p>
                  <p className={cn(
                    "text-sm",
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  )}>
                    Qty: {item.quantity}
                  </p>
                </div>
                <p className={cn(
                  "font-bold text-lg",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  {formatPrice(item.price * item.quantity)}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Order Total */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className={cn(
            "p-6 rounded-2xl mb-8 text-white",
            "bg-gradient-secondary"
          )}
        >
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold">Total Amount</span>
            <span className="text-3xl font-bold">{formatPrice(order.total)}</span>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/orders" className="flex-1">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all"
            >
              Track Order
            </motion.button>
          </Link>
          <Link href="/schools" className="flex-1">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "w-full py-4 rounded-lg font-bold transition-all",
                isDarkMode
                  ? "bg-gray-800 text-primary hover:bg-gray-700"
                  : "bg-gray-200 text-primary hover:bg-gray-300"
              )}
            >
              Continue Shopping
            </motion.button>
          </Link>
        </motion.div>

        {/* Download Invoice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-6 text-center"
        >
          <button className={cn(
            "text-primary font-medium underline hover:no-underline",
            isDarkMode ? "text-primary" : "text-primary"
          )}>
            📥 Download Invoice
          </button>
        </motion.div>
      </div>
    </div>
  )
}
