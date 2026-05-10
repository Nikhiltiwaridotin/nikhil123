"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuthStore, useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { showToast } from "@/components/Toast"
import { Mail, Lock, Eye, EyeOff } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuthStore()
  const { isDarkMode } = useUIStore()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.email || !formData.password) {
      showToast("Please fill all fields", "error")
      return
    }

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    login({
      id: "user-" + Date.now(),
      name: formData.email.split("@")[0],
      email: formData.email,
      phone: "",
      addresses: [],
      createdAt: new Date(),
    })

    showToast("Login successful! 🎉", "success")
    setIsLoading(false)
    router.push("/")
  }

  return (
    <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white")}>
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            "w-full max-w-md p-8 rounded-2xl shadow-lg",
            isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
          )}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">📚</div>
            <h1 className={cn(
              "text-3xl font-bold mb-2",
              isDarkMode ? "text-white" : "text-gray-900"
            )}>
              Welcome Back
            </h1>
            <p className={cn(
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Sign in to your SchoolStore account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className={cn(
                "block text-sm font-medium mb-2",
                isDarkMode ? "text-gray-300" : "text-gray-700"
              )}>
                Email
              </label>
              <div className="relative">
                <Mail size={20} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  className={cn(
                    "w-full pl-10 pr-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all",
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                      : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                  )}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className={cn(
                "block text-sm font-medium mb-2",
                isDarkMode ? "text-gray-300" : "text-gray-700"
              )}>
                Password
              </label>
              <div className="relative">
                <Lock size={20} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className={cn(
                    "w-full pl-10 pr-12 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all",
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                      : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className={isDarkMode ? "text-gray-300" : "text-gray-600"}>Remember me</span>
              </label>
              <a href="#" className="text-primary hover:underline font-medium">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading}
              className="w-full py-3 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </motion.button>
          </form>

          {/* Divider */}
          <div className={cn(
            "my-6 flex items-center gap-4",
            isDarkMode ? "text-gray-400" : "text-gray-400"
          )}>
            <div className="flex-1 h-px bg-current"></div>
            <span>OR</span>
            <div className="flex-1 h-px bg-current"></div>
          </div>

          {/* Social Login */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "w-full py-3 rounded-lg font-bold border-2 transition-all",
              isDarkMode
                ? "bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
                : "bg-white border-gray-200 text-gray-900 hover:bg-gray-50"
            )}
          >
            🔐 Sign in with Google
          </motion.button>

          {/* Sign Up Link */}
          <p className={cn(
            "text-center mt-6",
            isDarkMode ? "text-gray-300" : "text-gray-600"
          )}>
            Don't have an account?{" "}
            <Link href="/signup" className="text-primary font-bold hover:underline">
              Sign Up
            </Link>
          </p>

          {/* Demo Credentials */}
          <div className={cn(
            "mt-6 p-4 rounded-lg border",
            isDarkMode
              ? "bg-blue-900/20 border-blue-900/50 text-blue-300"
              : "bg-blue-50 border-blue-200 text-blue-700"
          )}>
            <p className="text-xs font-medium mb-2">Demo Credentials:</p>
            <p className="text-xs">Email: demo@schoolstore.com</p>
            <p className="text-xs">Password: demo123</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
