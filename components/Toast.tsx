"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface Toast {
  id: string
  message: string
  type: "success" | "error" | "info" | "warning"
  duration?: number
}

let toastId = 0
let toastCallback: ((toast: Toast) => void) | null = null

export function showToast(
  message: string,
  type: "success" | "error" | "info" | "warning" = "info",
  duration: number = 3000
) {
  const id = (toastId++).toString()
  const toast: Toast = { id, message, type, duration }
  toastCallback?.(toast)
}

export function Toast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    toastCallback = (toast) => {
      setToasts((prev) => [...prev, toast])

      if (toast.duration) {
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== toast.id))
        }, toast.duration)
      }
    }
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-50 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className={cn(
              "px-4 py-3 rounded-lg text-white font-medium mb-2 pointer-events-auto",
              toast.type === "success" && "bg-green-500",
              toast.type === "error" && "bg-red-500",
              toast.type === "info" && "bg-blue-500",
              toast.type === "warning" && "bg-yellow-500"
            )}
          >
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
