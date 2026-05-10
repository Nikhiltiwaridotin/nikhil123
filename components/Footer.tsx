"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"
import { useUIStore } from "@/store"
import { cn } from "@/lib/utils"

export function Footer() {
  const { isDarkMode } = useUIStore()

  const footerLinks = [
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Blog", href: "/blog" },
        { name: "Press", href: "/press" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Contact Us", href: "/contact" },
        { name: "FAQ", href: "/faq" },
        { name: "Shipping Info", href: "/shipping" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Return Policy", href: "/returns" },
        { name: "Refund Policy", href: "/refunds" },
      ],
    },
  ]

  return (
    <footer
      className={cn(
        "py-12 mt-20 transition-colors duration-300",
        isDarkMode ? "bg-gray-900 border-gray-800" : "bg-gray-50 border-gray-200",
        "border-t"
      )}
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Newsletter Section */}
        <div className={cn("rounded-lg p-8 mb-12 text-center", isDarkMode ? "bg-gray-800" : "bg-white")}>
          <h3 className={cn("text-2xl font-bold mb-4", isDarkMode ? "text-white" : "text-gray-900")}>
            Stay Updated
          </h3>
          <p className={cn("mb-6", isDarkMode ? "text-gray-400" : "text-gray-600")}>
            Subscribe to our newsletter for exclusive deals and updates
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className={cn(
                "flex-1 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary",
                isDarkMode ? "bg-gray-700 text-white placeholder-gray-400" : "bg-gray-50 text-gray-900"
              )}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-primary text-white rounded-lg font-medium hover:shadow-lg transition-shadow"
            >
              Subscribe
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-primary">
                📚
              </div>
              <div className={cn("font-bold text-lg", isDarkMode ? "text-white" : "text-gray-900")}>
                SchoolStore
              </div>
            </div>
            <p className={cn("text-sm mb-6", isDarkMode ? "text-gray-400" : "text-gray-600")}>
              Lucknow's fastest school book delivery platform. Get everything your student needs.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Instagram, href: "#" },
                { icon: Linkedin, href: "#" },
              ].map(({ icon: Icon, href }) => (
                <motion.a
                  key={href}
                  href={href}
                  whileHover={{ scale: 1.1 }}
                  className={cn(
                    "p-2 rounded-lg transition-colors",
                    isDarkMode
                      ? "bg-gray-800 text-gray-400 hover:text-primary"
                      : "bg-gray-200 text-gray-600 hover:text-primary"
                  )}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className={cn("font-bold mb-4", isDarkMode ? "text-white" : "text-gray-900")}>
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "text-sm hover:text-primary transition-colors",
                        isDarkMode ? "text-gray-400 hover:text-primary" : "text-gray-600 hover:text-primary"
                      )}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className={cn("font-bold mb-4", isDarkMode ? "text-white" : "text-gray-900")}>
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
              >
                <Phone size={16} />
                +91 9876 543 210
              </a>
              <a
                href="mailto:support@schoolstore.in"
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
              >
                <Mail size={16} />
                support@schoolstore.in
              </a>
              <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>Lucknow, Uttar Pradesh, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={cn(
            "border-t pt-8",
            isDarkMode ? "border-gray-800" : "border-gray-200"
          )}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className={cn("text-sm", isDarkMode ? "text-gray-400" : "text-gray-600")}>
              © 2024 SchoolStore. All rights reserved.
            </p>
            <div className="flex gap-4">
              <img
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 32'%3E%3Crect fill='%23FF5F00' width='48' height='32' rx='4'/%3E%3Ctext x='24' y='20' font-size='16' fill='white' text-anchor='middle' font-weight='bold'%3EMasterCard%3C/text%3E%3C/svg%3E"
                alt="Mastercard"
                className="h-6"
              />
              <img
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 32'%3E%3Crect fill='%231A1F71' width='48' height='32' rx='4'/%3E%3Ctext x='24' y='20' font-size='14' fill='white' text-anchor='middle' font-weight='bold'%3EUPI%3C/text%3E%3C/svg%3E"
                alt="UPI"
                className="h-6"
              />
              <img
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 32'%3E%3Crect fill='%23FFC439' width='48' height='32' rx='4'/%3E%3Ctext x='24' y='20' font-size='12' fill='%23003478' text-anchor='middle' font-weight='bold'%3ECOD%3C/text%3E%3C/svg%3E"
                alt="COD"
                className="h-6"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
