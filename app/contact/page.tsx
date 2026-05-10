"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { showToast } from "@/components/Toast"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const { isDarkMode } = useUIStore()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    showToast("Message sent successfully! We'll get back to you soon.", "success")
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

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
              Get in Touch
            </h1>
            <p className={cn(
              "text-xl",
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              We'd love to hear from you. Contact us anytime!
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto py-20 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: Phone,
              title: "Phone",
              content: "+91 9876 543 210",
              link: "tel:+919876543210",
            },
            {
              icon: Mail,
              title: "Email",
              content: "support@schoolstore.in",
              link: "mailto:support@schoolstore.in",
            },
            {
              icon: MapPin,
              title: "Location",
              content: "Lucknow, Uttar Pradesh, India",
              link: "#",
            },
          ].map((contact, i) => (
            <motion.a
              key={i}
              href={contact.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "p-8 rounded-xl text-center group hover:scale-105 transition-transform",
                isDarkMode
                  ? "bg-gray-800 border border-gray-700"
                  : "bg-white border border-gray-200"
              )}
            >
              <contact.icon className="w-12 h-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className={cn(
                "text-xl font-bold mb-2",
                isDarkMode ? "text-white" : "text-gray-900"
              )}>
                {contact.title}
              </h3>
              <p className={cn(
                isDarkMode ? "text-gray-300" : "text-gray-600"
              )}>
                {contact.content}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className={cn(
            "p-8 rounded-2xl",
            isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
          )}
        >
          <h2 className={cn(
            "text-3xl font-bold mb-8",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Send us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={cn(
                  "block text-sm font-medium mb-2",
                  isDarkMode ? "text-gray-300" : "text-gray-700"
                )}>
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  required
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
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  required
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
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="How can we help?"
                required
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
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Your message here..."
                rows={6}
                required
                className={cn(
                  "w-full px-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all resize-none",
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                )}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-4 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>

        {/* Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className={cn(
            "mt-16 p-8 rounded-xl text-center",
            isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
          )}
        >
          <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className={cn(
            "text-2xl font-bold mb-4",
            isDarkMode ? "text-white" : "text-gray-900"
          )}>
            Business Hours
          </h3>
          <p className={cn(
            "mb-2",
            isDarkMode ? "text-gray-300" : "text-gray-600"
          )}>
            Monday - Friday: 9:00 AM - 6:00 PM
          </p>
          <p className={cn(
            "mb-2",
            isDarkMode ? "text-gray-300" : "text-gray-600"
          )}>
            Saturday: 10:00 AM - 4:00 PM
          </p>
          <p className={cn(
            isDarkMode ? "text-gray-300" : "text-gray-600"
          )}>
            Sunday: Closed
          </p>
        </motion.div>
      </div>
    </div>
  )
}
