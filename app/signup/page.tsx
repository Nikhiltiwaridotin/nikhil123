"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuthStore, useUIStore } from "@/store"
import { cn } from "@/lib/utils"
import { showToast } from "@/components/Toast"
import { User, Mail, Phone, Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react"

export default function SignupPage() {
  const router = useRouter()
  const { login } = useAuthStore()
  const { isDarkMode } = useUIStore()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.phone) {
        showToast("Please fill all fields", "error")
        return
      }
      setStep(2)
      return
    }

    if (!formData.password || !formData.confirmPassword) {
      showToast("Please fill password fields", "error")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      showToast("Passwords do not match", "error")
      return
    }

    if (!formData.acceptTerms) {
      showToast("Please accept terms and conditions", "error")
      return
    }

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    login({
      id: "user-" + Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      addresses: [],
      createdAt: new Date(),
    })

    showToast("Account created successfully! 🎉", "success")
    setIsLoading(false)
    router.push("/")
  }

  return (
    <div className={cn(isDarkMode ? "bg-gray-900" : "bg-white")}>
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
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
              Create Account
            </h1>
            <p className={cn(
              isDarkMode ? "text-gray-300" : "text-gray-600"
            )}>
              Join SchoolStore and start shopping
            </p>
          </div>

          {/* Progress */}
          <div className="flex gap-2 mb-8">
            {[1, 2].map((s) => (
              <motion.div
                key={s}
                className={cn(
                  "flex-1 h-2 rounded-full transition-all",
                  step >= s ? "bg-primary" : isDarkMode ? "bg-gray-700" : "bg-gray-200"
                )}
              />
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSignup} className="space-y-4">
            {step === 1 ? (
              <>
                {/* Name */}
                <div>
                  <label className={cn(
                    "block text-sm font-medium mb-2",
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  )}>
                    Full Name
                  </label>
                  <div className="relative">
                    <User size={20} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className={cn(
                        "w-full pl-10 pr-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all",
                        isDarkMode
                          ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                          : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                      )}
                    />
                  </div>
                </div>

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

                {/* Phone */}
                <div>
                  <label className={cn(
                    "block text-sm font-medium mb-2",
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  )}>
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone size={20} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="9876543210"
                      className={cn(
                        "w-full pl-10 pr-4 py-3 rounded-lg border-2 outline-none focus:border-primary transition-all",
                        isDarkMode
                          ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                          : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                      )}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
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

                {/* Confirm Password */}
                <div>
                  <label className={cn(
                    "block text-sm font-medium mb-2",
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  )}>
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock size={20} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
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
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {/* Terms */}
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="acceptTerms"
                    checked={formData.acceptTerms}
                    onChange={handleInputChange}
                    className="mt-1 rounded"
                  />
                  <span className={cn("text-sm", isDarkMode ? "text-gray-300" : "text-gray-600")}>
                    I agree to the{" "}
                    <a href="#" className="text-primary font-medium hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-primary font-medium hover:underline">
                      Privacy Policy
                    </a>
                  </span>
                </label>
              </>
            )}

            {/* Buttons */}
            <div className="flex gap-3">
              {step === 2 && (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(1)}
                  className={cn(
                    "flex-1 py-3 rounded-lg font-bold transition-all",
                    isDarkMode
                      ? "bg-gray-700 text-white hover:bg-gray-600"
                      : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                  )}
                >
                  Back
                </motion.button>
              )}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isLoading}
                className="flex-1 py-3 bg-gradient-primary text-white rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Creating..." : step === 1 ? "Next" : "Create Account"}
              </motion.button>
            </div>
          </form>

          {/* Sign In Link */}
          <p className={cn(
            "text-center mt-6",
            isDarkMode ? "text-gray-300" : "text-gray-600"
          )}>
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
