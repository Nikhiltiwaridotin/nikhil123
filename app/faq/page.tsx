"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"

export default function FAQPage() {
  const { isDarkMode } = useUIStore()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      q: "How long does delivery take?",
      a: "We deliver within 2 days across Lucknow. Orders placed before 12 PM are delivered the next day.",
    },
    {
      q: "What are the delivery charges?",
      a: "Delivery charges are ₹99 for orders below ₹2,000. Orders above ₹2,000 get free delivery.",
    },
    {
      q: "Can I return books after purchase?",
      a: "Yes, we offer a 7-day return policy on unused and unopened items. Please contact our support team for return requests.",
    },
    {
      q: "Do you deliver to all areas of Lucknow?",
      a: "We deliver to all parts of Lucknow city. Enter your pincode at checkout to check availability.",
    },
    {
      q: "Can I modify my order after placing it?",
      a: "You can modify your order within 1 hour of placing it. Contact our support team immediately.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept UPI, Credit/Debit Cards, Digital Wallets, and Cash on Delivery.",
    },
    {
      q: "Are the books original and authentic?",
      a: "Yes, all our books are 100% original and sourced directly from authorized distributors.",
    },
    {
      q: "Do you have school-specific bundles?",
      a: "Yes! We have curated bundles for different schools and classes. Select your school to see available bundles.",
    },
    {
      q: "Is there a student discount?",
      a: "We offer 10% off on first orders and regular discounts for bulk purchases. Check our 'Deals' section.",
    },
    {
      q: "How do I track my order?",
      a: "Once your order is placed, you'll receive a tracking link via email. You can also track it from your 'Orders' page.",
    },
  ]

  return (
    <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white")}>
      {/* Header */}
      <section className={cn(
        "py-20 px-4 border-b",
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
      )}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className={cn(
              "text-5xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Frequently Asked Questions
            </h1>
            <p className={cn(
              "text-xl",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Find answers to common questions about our service
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <div className="max-w-4xl mx-auto py-20 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "rounded-lg overflow-hidden border-2 transition-all",
                openIndex === i
                  ? isDarkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                  : isDarkMode
                    ? "bg-gray-800 border-gray-700 hover:border-primary"
                    : "bg-white border-gray-200 hover:border-primary"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 flex items-center justify-between text-left focus:outline-none"
              >
                <h3 className={cn(
                  "text-lg font-bold",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  {faq.q}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="text-primary" size={24} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className={cn(
                      "border-t",
                      isDarkMode ? "border-gray-700" : "border-gray-200"
                    )}
                  >
                    <p className={cn(
                      "p-6",
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    )}>
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className={cn(
            "mt-20 p-12 rounded-2xl text-center",
            isDarkMode
              ? "bg-gradient-secondary text-white"
              : "bg-gradient-secondary text-white"
          )}
        >
          <h2 className="text-3xl font-bold mb-4">
            Didn't find your answer?
          </h2>
          <p className="text-blue-100 mb-8">
            Don't worry! Our support team is here to help you 24/7
          </p>
          <a href="/contact" className="inline-block px-8 py-3 bg-white text-secondary rounded-lg font-bold hover:shadow-lg transition-all">
            Contact Us
          </a>
        </motion.div>
      </div>
    </div>
  )
}
