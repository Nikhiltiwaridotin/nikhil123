"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Search, ShoppingCart, Heart, Menu, X, User, LogOut } from "lucide-react"
import { useCartStore, useWishlistStore, useAuthStore, useUIStore } from "@/store"
import { cn } from "@/lib/utils"

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showMenu, setShowMenu] = useState(false)

  const cart = useCartStore()
  const wishlist = useWishlistStore()
  const { user, isLoggedIn, logout } = useAuthStore()
  const { isDarkMode, toggleDarkMode } = useUIStore()

  const handleLogout = () => {
    logout()
    setShowMenu(false)
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isDarkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100",
        "border-b backdrop-blur-md bg-opacity-95"
      )}
    >
      {/* Announcement Bar */}
      <div
        className={cn(
          "py-2 px-4 text-center text-sm font-medium",
          isDarkMode
            ? "bg-gradient-primary text-white"
            : "bg-gradient-primary text-white"
        )}
      >
        🚚 2-Day Delivery Across Lucknow | 🎁 Flat 10% Off on First Order
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-primary"
            >
              📚
            </motion.div>
            <span
              className={cn(
                "font-bold hidden sm:block",
                isDarkMode ? "text-white" : "text-gray-900"
              )}
            >
              SchoolStore
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/schools"
              className={cn(
                "font-medium transition-colors hover:text-primary",
                isDarkMode ? "text-gray-300 hover:text-primary" : "text-gray-700"
              )}
            >
              Schools
            </Link>
            <Link
              href="/categories"
              className={cn(
                "font-medium transition-colors hover:text-primary",
                isDarkMode ? "text-gray-300 hover:text-primary" : "text-gray-700"
              )}
            >
              Categories
            </Link>
            <Link
              href="/about"
              className={cn(
                "font-medium transition-colors hover:text-primary",
                isDarkMode ? "text-gray-300 hover:text-primary" : "text-gray-700"
              )}
            >
              About
            </Link>
          </nav>

          {/* Search Bar */}
          <div className={cn("hidden md:flex flex-1 max-w-xs", "relative")}>
            <input
              type="text"
              placeholder="Search books, stationery..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                "w-full px-4 py-2 rounded-lg border-2 outline-none transition-all",
                isDarkMode
                  ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-primary"
                  : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500 focus:border-primary"
              )}
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors">
              <Search size={20} />
            </button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={toggleDarkMode}
              className={cn(
                "p-2 rounded-lg transition-colors",
                isDarkMode
                  ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              )}
            >
              {isDarkMode ? "☀️" : "🌙"}
            </motion.button>

            {/* Wishlist */}
            <Link href="/wishlist" className="relative">
              <motion.button
                whileHover={{ scale: 1.1 }}
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  isDarkMode
                    ? "bg-gray-800 text-gray-300 hover:text-primary"
                    : "bg-gray-100 text-gray-700 hover:text-primary"
                )}
              >
                <Heart size={20} />
                {wishlist.items.length > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {wishlist.items.length}
                  </span>
                )}
              </motion.button>
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative">
              <motion.button
                whileHover={{ scale: 1.1 }}
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  isDarkMode
                    ? "bg-gray-800 text-gray-300 hover:text-primary"
                    : "bg-gray-100 text-gray-700 hover:text-primary"
                )}
              >
                <ShoppingCart size={20} />
                {cart.getTotalItems() > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {cart.getTotalItems()}
                  </span>
                )}
              </motion.button>
            </Link>

            {/* Auth Dropdown */}
            <div className="hidden md:block relative group">
              <motion.button
                whileHover={{ scale: 1.1 }}
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  isDarkMode
                    ? "bg-gray-800 text-gray-300 hover:text-primary"
                    : "bg-gray-100 text-gray-700 hover:text-primary"
                )}
              >
                <User size={20} />
              </motion.button>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileHover={{ opacity: 1, y: 0 }}
                className={cn(
                  "absolute right-0 top-full mt-2 w-48 rounded-lg shadow-lg hidden group-hover:block",
                  isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
                )}
              >
                {isLoggedIn && user ? (
                  <>
                    <div className="px-4 py-3 border-b border-gray-700">
                      <p className={cn("font-semibold", isDarkMode ? "text-white" : "text-gray-900")}>
                        {user.name}
                      </p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      className={cn(
                        "block px-4 py-2 hover:bg-opacity-50",
                        isDarkMode
                          ? "text-gray-300 hover:bg-gray-700"
                          : "text-gray-700 hover:bg-gray-100"
                      )}
                    >
                      Profile
                    </Link>
                    <Link
                      href="/orders"
                      className={cn(
                        "block px-4 py-2 hover:bg-opacity-50",
                        isDarkMode
                          ? "text-gray-300 hover:bg-gray-700"
                          : "text-gray-700 hover:bg-gray-100"
                      )}
                    >
                      Orders
                    </Link>
                    <button
                      onClick={handleLogout}
                      className={cn(
                        "w-full text-left px-4 py-2 hover:bg-opacity-50 flex items-center gap-2",
                        isDarkMode
                          ? "text-red-400 hover:bg-gray-700"
                          : "text-red-600 hover:bg-gray-100"
                      )}
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className={cn(
                        "block px-4 py-2 hover:bg-opacity-50",
                        isDarkMode
                          ? "text-gray-300 hover:bg-gray-700"
                          : "text-gray-700 hover:bg-gray-100"
                      )}
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      className={cn(
                        "block px-4 py-2 hover:bg-opacity-50 border-t",
                        isDarkMode
                          ? "text-gray-300 hover:bg-gray-700 border-gray-700"
                          : "text-gray-700 hover:bg-gray-100 border-gray-200"
                      )}
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
            >
              {showMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={cn(
              "mt-4 pb-4 border-t",
              isDarkMode ? "border-gray-800" : "border-gray-200"
            )}
          >
            <div className="flex flex-col gap-4">
              <Link href="/schools" className="text-primary font-medium">
                Schools
              </Link>
              <Link href="/categories" className="text-primary font-medium">
                Categories
              </Link>
              <Link href="/about" className="text-primary font-medium">
                About
              </Link>
              {isLoggedIn && user ? (
                <>
                  <Link href="/profile" className="text-primary font-medium">
                    Profile
                  </Link>
                  <Link href="/orders" className="text-primary font-medium">
                    Orders
                  </Link>
                  <button onClick={handleLogout} className="text-red-600 font-medium">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-primary font-medium">
                    Login
                  </Link>
                  <Link href="/signup" className="text-primary font-medium">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </header>
  )
}
