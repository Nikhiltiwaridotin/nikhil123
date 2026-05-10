"use client"

import { motion } from "framer-motion"
import { useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { Users, Target, Heart, Zap } from "lucide-react"

export default function AboutPage() {
  const { isDarkMode } = useUIStore()

  return (
    <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white")}>
      {/* Hero */}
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
              About SchoolStore
            </h1>
            <p className={cn(
              "text-xl",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Making school shopping easy and affordable for every student in Lucknow
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                icon: Target,
                title: "Our Mission",
                description: "To make school book shopping convenient, affordable, and accessible to every student and parent in Lucknow with fast delivery and premium quality.",
              },
              {
                icon: Heart,
                title: "Our Vision",
                description: "To become Lucknow's most trusted platform for school supplies, delivering excellence one order at a time.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className={cn(
                  "p-8 rounded-xl",
                  isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
                )}
              >
                <item.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className={cn(
                  "text-2xl font-bold mb-4",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  {item.title}
                </h3>
                <p className={cn(
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                )}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className={cn(
        "py-20 px-4",
        isDarkMode ? "bg-gray-800" : "bg-gray-50"
      )}>
        <div className="max-w-4xl mx-auto">
          <h2 className={cn(
            "text-4xl font-bold text-center mb-12",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "⚡", title: "Speed", description: "2-day delivery across Lucknow" },
              { icon: "💰", title: "Affordability", description: "Best prices guaranteed" },
              { icon: "✨", title: "Quality", description: "Premium products only" },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className={cn(
                  "text-xl font-bold mb-2",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  {value.title}
                </h3>
                <p className={cn(
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                )}>
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className={cn(
            "text-4xl font-bold text-center mb-12",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Our Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Priya Sharma", role: "Founder & CEO", emoji: "👩‍💼" },
              { name: "Rajesh Kumar", role: "Head of Operations", emoji: "👨‍💼" },
              { name: "Neha Patel", role: "Customer Success Lead", emoji: "👩‍💼" },
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "p-6 rounded-xl text-center",
                  isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
                )}
              >
                <div className="text-5xl mb-4">{member.emoji}</div>
                <h3 className={cn(
                  "text-lg font-bold mb-1",
                  isDarkMode ? "text-white" : "text-gray-900"
                )}>
                  {member.name}
                </h3>
                <p className={cn(
                  "text-sm",
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                )}>
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={cn(
        "py-20 px-4",
        isDarkMode ? "bg-gradient-secondary" : "bg-gradient-secondary"
      )}>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { number: "50K+", label: "Happy Customers" },
              { number: "8", label: "Partner Schools" },
              { number: "500+", label: "Products" },
              { number: "2", label: "Days Delivery" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-4xl font-bold mb-2">{stat.number}</p>
                <p className="text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
