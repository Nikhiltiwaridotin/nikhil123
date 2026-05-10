export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ")
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(price)
}

export function generateOrderId(): string {
  return "ORD" + Date.now().toString().slice(-8)
}

export function getDiscountAmount(original: number, discounted: number): number {
  return original - discounted
}

export function getDiscountPercentage(original: number, discounted: number): number {
  return Math.round(((original - discounted) / original) * 100)
}

export function truncateText(text: string, length: number): string {
  return text.length > length ? text.slice(0, length) + "..." : text
}

export function getDeliveryDate(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toLocaleDateString("en-IN", { weekday: "long", month: "short", day: "numeric" })
}

export function validateEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

export function validatePhone(phone: string): boolean {
  return phone.length === 10 && /^\d+$/.test(phone)
}
