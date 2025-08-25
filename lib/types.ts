export interface Product {
  id: string
  name: string
  description: string
  price: number
  comparePrice?: number
  category: string
  brand: string
  images: string[]
  stock: number
  rating: number
  reviewCount: number
  createdAt: string
  updatedAt: string
  isActive: boolean
  tags: string[]
}

export interface Category {
  id: string
  name: string
  description?: string
  image?: string
  isActive: boolean
  createdAt: string
}

export interface Brand {
  id: string
  name: string
  logo?: string
  isActive: boolean
  createdAt: string
}

export interface User {
  id: string
  email: string
  name: string
  role: 'customer' | 'admin'
  isActive: boolean
  createdAt: string
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  total: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  shippingAddress: Address
  paymentMethod: string
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  productId: string
  productName: string
  quantity: number
  price: number
  image: string
}

export interface Address {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
  isApproved: boolean
}

export interface Banner {
  id: string
  title: string
  subtitle?: string
  image: string
  link?: string
  isActive: boolean
  order: number
}

export interface Coupon {
  id: string
  code: string
  type: 'percentage' | 'fixed'
  value: number
  minOrder?: number
  maxDiscount?: number
  usageLimit?: number
  usageCount: number
  expiresAt?: string
  isActive: boolean
  createdAt: string
}