"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { SchoolCard } from "@/components/SchoolCard"
import { BundleCard } from "@/components/BundleCard"
import { schools, bundles, testimonials, categories } from "@/data/mock"
import { cn } from "@/lib/utils"
import { useUIStore } from "@/store"
import { ArrowRight, Truck, Award, Users, Zap } from "lucide-react"

export default function Home() {
  const { isDarkMode } = useUIStore()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  return (
    <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white")}>
      {/* Hero Section */}
      <section className={cn(
        "py-20 md:py-32 px-4",
        isDarkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
          : "bg-gradient-to-br from-white via-blue-50 to-white"
      )}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block mb-6"
            >
              <div className="px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary font-medium text-sm">
                🎉 Join 50,000+ Happy Parents
              </div>
            </motion.div>

            {/* Main Headline */}
            <h1 className={cn(
              "text-4xl md:text-6xl font-bold mb-6 leading-tight",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Lucknow's Fastest{" "}
              <span className="text-transparent bg-clip-text bg-gradient-primary">
                School Book Delivery
              </span>{" "}
              Platform
            </h1>

            {/* Subheadline */}
            <p className={cn(
              "text-xl md:text-2xl mb-8 max-w-2xl mx-auto",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Get complete school book sets delivered within 2 days. Premium quality at the best prices.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/schools" className="px-8 py-4 bg-gradient-primary text-white rounded-lg font-bold text-lg hover:shadow-lg transition-all inline-flex items-center gap-2">
                  Shop Now
                  <ArrowRight size={20} />
                </Link>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/schools" className={cn(
                  "px-8 py-4 rounded-lg font-bold text-lg border-2 border-primary text-primary hover:shadow-lg transition-all",
                  isDarkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-white hover:bg-gray-50"
                )}>
                  Explore Schools
                </Link>
              </motion.button>
            </div>

            {/* Floating Elements */}
            <div className="relative h-96 hidden md:block">
              <motion.div
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute left-10 text-6xl"
              >
                📚
              </motion.div>
              <motion.div
                animate={{ y: [0, 30, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute right-10 text-6xl"
              >
                ✏️
              </motion.div>
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-20 left-1/2 text-6xl"
              >
                🎒
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className={cn(
        "py-12 px-4",
        isDarkMode ? "bg-gray-800" : "bg-gray-50"
      )}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Truck, label: "2-Day Delivery", value: "Lucknow-wide" },
              { icon: Award, label: "Premium Quality", value: "Guaranteed" },
              { icon: Users, label: "Trusted By", value: "50,000+ Families" },
              { icon: Zap, label: "Fast Checkout", value: "In Seconds" },
            ].map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <Icon className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="font-bold">{label}</p>
                <p className={cn("text-sm", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                  {value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Schools Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className={cn(
              "text-3xl md:text-4xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Partner Schools in Lucknow
            </h2>
            <p className={cn(
              "text-lg",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Premium education partners we deliver to
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {schools.map((school, i) => (
              <SchoolCard key={school.id} school={school} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className={cn(
        "py-20 px-4",
        isDarkMode ? "bg-gray-800" : "bg-gray-50"
      )}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className={cn(
              "text-3xl md:text-4xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Shop by Category
            </h2>
            <p className={cn(
              "text-lg",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Everything your student needs, in one place
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {categories.map((category, i) => (
              <motion.div
                key={category.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -8 }}
                className={cn(
                  "p-6 rounded-xl text-center cursor-pointer transition-all hover:shadow-lg",
                  isDarkMode ? "bg-gray-700 border border-gray-600" : "bg-white border border-gray-200"
                )}
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className={cn("font-bold mb-1", isDarkMode ? "text-white" : "text-gray-900")}>
                  {category.name}
                </h3>
                <p className={cn("text-xs", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                  {category.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Top Bundles Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className={cn(
              "text-3xl md:text-4xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Top Selling Bundles
            </h2>
            <p className={cn(
              "text-lg",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Complete book sets for every class
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {bundles.slice(0, 6).map((bundle, i) => (
              <BundleCard key={bundle.id} bundle={bundle} index={i} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mt-12"
          >
            <Link href="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all"
              >
                View All Bundles
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className={cn(
        "py-20 px-4",
        isDarkMode ? "bg-gray-800" : "bg-gray-50"
      )}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className={cn(
              "text-3xl md:text-4xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Why Choose SchoolStore?
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: "⚡",
                title: "Lightning Fast",
                description: "2-day delivery across Lucknow. Order today, receive within 48 hours.",
              },
              {
                icon: "💰",
                title: "Best Prices",
                description: "Get the lowest prices on school books and stationery. Save up to 30%.",
              },
              {
                icon: "✅",
                title: "Quality Guaranteed",
                description: "100% authentic books and premium quality stationery items.",
              },
              {
                icon: "👨‍👩‍👧‍👦",
                title: "Parent Trusted",
                description: "Trusted by 50,000+ parents and schools in Lucknow.",
              },
              {
                icon: "📚",
                title: "Complete Bundles",
                description: "School-specific bundles for every class. Everything in one place.",
              },
              {
                icon: "🛡️",
                title: "Secure Checkout",
                description: "Safe and secure payment. Multiple payment options available.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className={cn(
                  "p-8 rounded-xl",
                  isDarkMode ? "bg-gray-700 border border-gray-600" : "bg-white border border-gray-200"
                )}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className={cn("text-xl font-bold mb-2", isDarkMode ? "text-white" : "text-gray-900")}>
                  {item.title}
                </h3>
                <p className={cn(isDarkMode ? "text-gray-300" : "text-gray-600")}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className={cn(
              "text-3xl md:text-4xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              What Parents Say
            </h2>
            <p className={cn(
              "text-lg",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Real reviews from real customers
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className={cn(
                  "p-6 rounded-xl",
                  isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
                )}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className={cn("mb-4", isDarkMode ? "text-gray-300" : "text-gray-600")}>
                  "{testimonial.comment}"
                </p>
                <div className="flex items-center gap-2">
                  <div className="text-2xl">{testimonial.avatar}</div>
                  <div>
                    <p className={cn("font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                      {testimonial.author}
                    </p>
                    <p className={cn("text-xs", isDarkMode ? "text-gray-400" : "text-gray-500")}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={cn(
        "py-20 px-4",
        isDarkMode
          ? "bg-gradient-secondary"
          : "bg-gradient-secondary"
      )}>
        <div className="max-w-4xl mx-auto text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Shop?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Select your school and start building your cart. Delivery in just 2 days!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/schools" className="px-8 py-4 bg-white text-secondary rounded-lg font-bold text-lg hover:shadow-lg transition-all inline-flex items-center gap-2">
                Start Shopping
                <ArrowRight size={20} />
              </Link>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className={cn(
              "text-3xl md:text-4xl font-bold mb-4",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Frequently Asked Questions
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="space-y-4"
          >
            {[
              { q: "How long does delivery take?", a: "We deliver within 2 days across Lucknow." },
              { q: "Can I return books?", a: "Yes, we have a 7-day return policy on unused items." },
              { q: "Do you deliver to all areas of Lucknow?", a: "Yes, we deliver to all parts of Lucknow city." },
              { q: "Can I modify my order after placing it?", a: "Contact us within 1 hour of placing the order." },
            ].map((faq, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
                className={cn(
                  "p-6 rounded-lg cursor-pointer hover:shadow-lg transition-all",
                  isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
                )}
              >
                <h3 className={cn("font-bold mb-2 flex items-center gap-2", isDarkMode ? "text-white" : "text-gray-900")}>
                  <span className="text-primary">Q:</span> {faq.q}
                </h3>
                <p className={cn("ml-6", isDarkMode ? "text-gray-300" : "text-gray-600")}>
                  <span className="text-primary">A:</span> {faq.a}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mt-12"
          >
            <Link href="/faq">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "px-8 py-3 rounded-lg font-bold transition-all",
                  isDarkMode
                    ? "bg-gray-800 text-primary hover:bg-gray-700"
                    : "bg-gray-100 text-primary hover:bg-gray-200"
                )}
              >
                View All FAQs
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
