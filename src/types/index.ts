export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  brand: string
  images: string[]
  stock: number
  rating: number
  reviewCount: number
  isActive: boolean
  isFeatured: boolean
  tags: string[]
  createdAt: string
}

export interface Category {
  id: string
  name: string
  description?: string
  image?: string
  isActive: boolean
}

export interface Brand {
  id: string
  name: string
  logo?: string
  isActive: boolean
}

export interface User {
  id: string
  email: string
  name: string
  role: 'customer' | 'admin'
  avatar?: string
  createdAt: string
}

export interface CartItem {
  product: Product
  quantity: number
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

export interface Banner {
  id: string
  title: string
  subtitle?: string
  image: string
  link?: string
  isActive: boolean
  order: number
}