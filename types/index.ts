export interface School {
  id: string
  name: string
  city: string
  state: string
  logo: string
  rating: number
  minPrice: number
  studentsCount: number
  booksAvailable: number
}

export interface Class {
  id: string
  name: string
  number: number
  studentsCount: number
  startingPrice: number
  bundleCount: number
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice: number
  rating: number
  reviews: number
  image: string
  category: string
  stock: number
  discount?: number
  tags?: string[]
}

export interface Bundle {
  id: string
  name: string
  schoolId: string
  classId: string
  description: string
  price: number
  originalPrice: number
  rating: number
  reviews: number
  image: string
  products: Product[]
  discount: number
  deliveryDays: number
  inStock: boolean
}

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
  type: "bundle" | "product"
}

export interface Order {
  id: string
  date: Date
  items: CartItem[]
  subtotal: number
  deliveryCharges: number
  tax: number
  total: number
  status: "pending" | "processing" | "delivered"
  estimatedDelivery: string
}

export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  addresses: Address[]
  createdAt: Date
}

export interface Address {
  id: string
  fullName: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  isDefault: boolean
}

export interface Review {
  id: string
  productId: string
  author: string
  rating: number
  comment: string
  date: Date
}

export interface Testimonial {
  id: string
  author: string
  role: string
  comment: string
  avatar: string
}

export interface Category {
  id: string
  name: string
  icon: string
  description: string
}
