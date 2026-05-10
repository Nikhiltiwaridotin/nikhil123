"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useCartStore, useUIStore } from "@/store"
import { cn, formatPrice } from "@/lib/utils"
import { Trash2, ShoppingCart, Plus, Minus } from "lucide-react"
import { showToast } from "@/components/Toast"

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems, clearCart } = useCartStore()
  const { isDarkMode } = useUIStore()

  const subtotal = getTotalPrice()
  const deliveryCharges = subtotal > 0 ? 99 : 0
  const tax = Math.round(subtotal * 0.1)
  const total = subtotal + deliveryCharges + tax

  const handleRemove = (id: string) => {
    removeItem(id)
    showToast("Item removed from cart", "info")
  }

  const handleCheckout = () => {
    if (items.length === 0) {
      showToast("Add items to cart first", "warning")
      return
    }
    // Proceed to checkout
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
            Shopping Cart
          </h1>
          <p className={cn(
            "text-lg mt-2",
            isDarkMode ? "text-gray-300" : "text-gray-600"
          )}>
            {getTotalItems()} {getTotalItems() === 1 ? "item" : "items"} in cart
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {items.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                {items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={cn(
                      "p-6 rounded-xl border-2 flex gap-4",
                      isDarkMode
                        ? "bg-gray-800 border-gray-700"
                        : "bg-white border-gray-200"
                    )}
                  >
                    {/* Product Image */}
                    <div className="text-6xl flex-shrink-0">{item.image}</div>

                    {/* Product Info */}
                    <div className="flex-1">
                      <h3 className={cn(
                        "font-bold text-lg mb-2",
                        isDarkMode ? "text-white" : "text-gray-900"
                      )}>
                        {item.name}
                      </h3>
                      <p className={cn(
                        "text-sm mb-4",
                        isDarkMode ? "text-gray-400" : "text-gray-500"
                      )}>
                        Type: {item.type}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className={cn(
                            "p-1 rounded transition-colors",
                            isDarkMode
                              ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          )}
                        >
                          <Minus size={18} />
                        </button>
                        <span className={cn(
                          "font-bold w-12 text-center",
                          isDarkMode ? "text-white" : "text-gray-900"
                        )}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className={cn(
                            "p-1 rounded transition-colors",
                            isDarkMode
                              ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          )}
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>

                    {/* Price and Remove */}
                    <div className="text-right flex flex-col justify-between">
                      <div>
                        <p className={cn(
                          "text-2xl font-bold",
                          isDarkMode ? "text-white" : "text-gray-900"
                        )}>
                          {formatPrice(item.price * item.quantity)}
                        </p>
                        <p className={cn(
                          "text-sm",
                          isDarkMode ? "text-gray-400" : "text-gray-500"
                        )}>
                          {formatPrice(item.price)} each
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleRemove(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                      >
                        <Trash2 size={20} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}

                {/* Continue Shopping */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <Link href="/schools">
                    <button className={cn(
                      "px-6 py-3 rounded-lg font-medium transition-colors",
                      isDarkMode
                        ? "text-primary hover:bg-gray-800"
                        : "text-primary hover:bg-gray-100"
                    )}>
                      ← Continue Shopping
                    </button>
                  </Link>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
              >
                <ShoppingCart size={80} className="text-gray-300 mx-auto mb-4" />
                <h2 className={cn(
                  "text-2xl font-bold mb-4",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  Your cart is empty
                </h2>
                <p className={cn(
                  "mb-8",
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                )}>
                  Add some books and bundles to get started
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

          {/* Cart Summary */}
          {items.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "p-6 rounded-xl h-fit sticky top-40",
                isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
              )}
            >
              <h3 className={cn(
                "text-2xl font-bold mb-6",
                isDarkMode ? "text-white" : "text-gray-900"
              )}>
                Order Summary
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className={isDarkMode ? "text-gray-300" : "text-gray-600"}>Subtotal</span>
                  <span className={cn(
                    "font-bold",
                    isDarkMode ? "text-white" : "text-gray-900"
                  )}>
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={isDarkMode ? "text-gray-300" : "text-gray-600"}>Delivery</span>
                  <span className={cn(
                    "font-bold",
                    isDarkMode ? "text-white" : "text-gray-900"
                  )}>
                    {subtotal > 0 ? formatPrice(deliveryCharges) : "FREE"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={isDarkMode ? "text-gray-300" : "text-gray-600"}>Tax (10%)</span>
                  <span className={cn(
                    "font-bold",
                    isDarkMode ? "text-white" : "text-gray-900"
                  )}>
                    {formatPrice(tax)}
                  </span>
                </div>
                <div className={cn(
                  "border-t pt-4",
                  isDarkMode ? "border-gray-700" : "border-gray-200"
                )}>
                  <div className="flex justify-between mb-6">
                    <span className={cn(
                      "text-lg font-bold",
                      isDarkMode ? "text-white" : "text-gray-900"
                    )}>
                      Total
                    </span>
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Promo code"
                  className={cn(
                    "w-full px-4 py-2 rounded-lg border-2 outline-none focus:border-primary transition-all text-sm",
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                      : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500"
                  )}
                />
                <button className={cn(
                  "w-full mt-2 py-2 rounded-lg font-medium transition-colors text-sm",
                  isDarkMode
                    ? "text-primary hover:bg-gray-700"
                    : "text-primary hover:bg-gray-100"
                )}>
                  Apply Promo
                </button>
              </div>

              {/* Checkout Buttons */}
              <Link href="/checkout" className="block mb-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCheckout}
                  className="w-full py-3 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all"
                >
                  Proceed to Checkout
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => clearCart()}
                className={cn(
                  "w-full py-3 rounded-lg font-bold transition-colors",
                  isDarkMode
                    ? "bg-red-900/20 text-red-400 hover:bg-red-900/30"
                    : "bg-red-50 text-red-600 hover:bg-red-100"
                )}
              >
                Clear Cart
              </motion.button>

              {/* Delivery Info */}
              <div className={cn(
                "mt-6 p-4 rounded-lg",
                isDarkMode ? "bg-green-900/20 border border-green-900/50" : "bg-green-50 border border-green-200"
              )}>
                <p className={cn(
                  "text-sm font-medium flex items-center gap-2",
                  isDarkMode ? "text-green-400" : "text-green-700"
                )}>
                  ✓ Arrives in 2 days
                </p>
                <p className={cn(
                  "text-xs mt-1",
                  isDarkMode ? "text-green-300" : "text-green-600"
                )}>
                  Free delivery on orders above ₹2,000
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
