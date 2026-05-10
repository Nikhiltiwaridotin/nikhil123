"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCartStore, useUIStore } from "@/store"
import { cn, formatPrice, generateOrderId } from "@/lib/utils"
import { useState } from "react"
import { showToast } from "@/components/Toast"
import { CreditCard, DollarSign, Smartphone, TrendingDown } from "lucide-react"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice } = useCartStore()
  const { isDarkMode } = useUIStore()
  const [currentStep, setCurrentStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState("upi")
  const [isProcessing, setIsProcessing] = useState(false)

  const subtotal = getTotalPrice()
  const deliveryCharges = subtotal > 0 ? 99 : 0
  const tax = Math.round(subtotal * 0.1)
  const total = subtotal + deliveryCharges + tax

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "Lucknow",
    pincode: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePlaceOrder = async () => {
    // Validate form
    if (!formData.fullName || !formData.phone || !formData.address || !formData.pincode) {
      showToast("Please fill all required fields", "error")
      return
    }

    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const orderId = generateOrderId()
    localStorage.setItem(
      `order-${orderId}`,
      JSON.stringify({
        orderId,
        items,
        total,
        date: new Date(),
        address: formData,
      })
    )

    showToast("Order placed successfully!", "success")
    setIsProcessing(false)
    router.push(`/order-success/${orderId}`)
  }

  if (items.length === 0) {
    return (
      <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white", "min-h-screen flex items-center justify-center")}>
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className={cn(
            "text-2xl font-bold mb-4",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Your cart is empty
          </h1>
          <Link href="/schools">
            <button className="px-8 py-3 bg-gradient-primary text-white rounded-lg font-bold mt-4">
              Continue Shopping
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
            Checkout
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {/* Step Indicator */}
            <div className="flex gap-4 mb-12">
              {[
                { step: 1, label: "Delivery" },
                { step: 2, label: "Payment" },
                { step: 3, label: "Confirm" },
              ].map((s) => (
                <div key={s.step} className="flex-1">
                  <motion.button
                    onClick={() => setCurrentStep(s.step)}
                    className={cn(
                      "w-full py-3 px-4 rounded-lg font-bold transition-all mb-2",
                      currentStep >= s.step
                        ? "bg-gradient-primary text-white"
                        : isDarkMode
                          ? "bg-gray-700 text-gray-300"
                          : "bg-gray-200 text-gray-500"
                    )}
                  >
                    {s.step}
                  </motion.button>
                  <p className={cn(
                    "text-sm text-center",
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  )}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Step 1: Delivery Address */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={cn(
                  "p-8 rounded-xl border-2 mb-8",
                  isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
                )}
              >
                <h2 className={cn(
                  "text-2xl font-bold mb-6",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  Delivery Address
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className={cn(
                      "block text-sm font-medium mb-2",
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    )}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className={cn(
                        "w-full px-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all",
                        isDarkMode
                          ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                          : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={cn(
                        "block text-sm font-medium mb-2",
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      )}>
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className={cn(
                          "w-full px-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all",
                          isDarkMode
                            ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                            : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                        )}
                      />
                    </div>
                    <div>
                      <label className={cn(
                        "block text-sm font-medium mb-2",
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      )}>
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="9876543210"
                        className={cn(
                          "w-full px-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all",
                          isDarkMode
                            ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                            : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                        )}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={cn(
                      "block text-sm font-medium mb-2",
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    )}>
                      Address *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="123 Main Street, Apartment 4B"
                      rows={3}
                      className={cn(
                        "w-full px-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all resize-none",
                        isDarkMode
                          ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                          : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={cn(
                        "block text-sm font-medium mb-2",
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      )}>
                        Pincode *
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        placeholder="226001"
                        className={cn(
                          "w-full px-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all",
                          isDarkMode
                            ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                            : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                        )}
                      />
                    </div>
                    <div>
                      <label className={cn(
                        "block text-sm font-medium mb-2",
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      )}>
                        City
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        disabled
                        className={cn(
                          "w-full px-4 py-3 rounded-lg border-2 outline-none",
                          isDarkMode
                            ? "bg-gray-700 border-gray-600 text-gray-400"
                            : "bg-gray-100 border-gray-200 text-gray-500"
                        )}
                      />
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentStep(2)}
                  className="w-full mt-8 py-3 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all"
                >
                  Continue to Payment
                </motion.button>
              </motion.div>
            )}

            {/* Step 2: Payment Method */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "p-8 rounded-xl border-2 mb-8",
                  isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
                )}
              >
                <h2 className={cn(
                  "text-2xl font-bold mb-6",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  Choose Payment Method
                </h2>

                <div className="space-y-3">
                  {[
                    { id: "upi", icon: Smartphone, label: "UPI Payment" },
                    { id: "card", icon: CreditCard, label: "Credit/Debit Card" },
                    { id: "wallet", icon: DollarSign, label: "Digital Wallet" },
                    { id: "cod", icon: TrendingDown, label: "Cash on Delivery" },
                  ].map(({ id, icon: Icon, label }) => (
                    <motion.button
                      key={id}
                      onClick={() => setPaymentMethod(id)}
                      className={cn(
                        "w-full p-4 rounded-lg border-2 flex items-center gap-3 transition-all",
                        paymentMethod === id
                          ? "bg-gradient-primary text-white border-primary"
                          : isDarkMode
                            ? "bg-gray-700 border-gray-600 text-gray-300 hover:border-primary"
                            : "bg-white border-gray-200 text-gray-700 hover:border-primary"
                      )}
                    >
                      <Icon size={24} />
                      <span className="font-bold">{label}</span>
                    </motion.button>
                  ))}
                </div>

                <div className="flex gap-4 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentStep(1)}
                    className={cn(
                      "flex-1 py-3 rounded-lg font-bold transition-all",
                      isDarkMode
                        ? "bg-gray-700 text-white hover:bg-gray-600"
                        : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                    )}
                  >
                    Back
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentStep(3)}
                    className="flex-1 py-3 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all"
                  >
                    Review Order
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "p-8 rounded-xl border-2 mb-8",
                  isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
                )}
              >
                <h2 className={cn(
                  "text-2xl font-bold mb-6",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  Order Review
                </h2>

                <div className="space-y-4 mb-6">
                  <div className={cn(
                    "p-4 rounded-lg",
                    isDarkMode ? "bg-gray-700" : "bg-gray-50"
                  )}>
                    <p className={cn("text-sm font-medium mb-2", isDarkMode ? "text-gray-300" : "text-gray-600")}>
                      Delivery Address
                    </p>
                    <p className={cn("font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                      {formData.fullName}
                    </p>
                    <p className={cn("text-sm", isDarkMode ? "text-gray-300" : "text-gray-600")}>
                      {formData.address}
                    </p>
                  </div>

                  <div className={cn(
                    "p-4 rounded-lg",
                    isDarkMode ? "bg-gray-700" : "bg-gray-50"
                  )}>
                    <p className={cn("text-sm font-medium mb-2", isDarkMode ? "text-gray-300" : "text-gray-600")}>
                      Payment Method
                    </p>
                    <p className={cn("font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                      {paymentMethod.toUpperCase()}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentStep(2)}
                    className={cn(
                      "flex-1 py-3 rounded-lg font-bold transition-all",
                      isDarkMode
                        ? "bg-gray-700 text-white hover:bg-gray-600"
                        : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                    )}
                  >
                    Back
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="flex-1 py-3 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? "Processing..." : "Place Order"}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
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

            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <div className="flex-1">
                    <p className={cn("font-medium line-clamp-1", isDarkMode ? "text-white" : "text-gray-900")}>
                      {item.name}
                    </p>
                    <p className={cn("text-sm", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                      x{item.quantity}
                    </p>
                  </div>
                  <span className={cn("font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className={cn(
              "border-t pt-4 space-y-2 mb-6",
              isDarkMode ? "border-gray-700" : "border-gray-200"
            )}>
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
                  {formatPrice(deliveryCharges)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? "text-gray-300" : "text-gray-600"}>Tax</span>
                <span className={cn(
                  "font-bold",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  {formatPrice(tax)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-700 dark:border-gray-700">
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

            <div className={cn(
              "p-4 rounded-lg",
              isDarkMode ? "bg-green-900/20 border border-green-900/50" : "bg-green-50 border border-green-200"
            )}>
              <p className={cn(
                "text-sm font-medium",
                isDarkMode ? "text-green-400" : "text-green-700"
              )}>
                ✓ Delivery in 2 days
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
