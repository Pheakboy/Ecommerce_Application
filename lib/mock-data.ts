import { Product, Category, Brand, Banner, User, Order } from './types'

export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    description: 'Latest gadgets and electronic devices',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Fashion',
    description: 'Trendy clothing and accessories',
    image: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg?auto=compress&cs=tinysrgb&w=800',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Home & Garden',
    description: 'Everything for your home and garden',
    image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  }
]

export const mockBrands: Brand[] = [
  {
    id: '1',
    name: 'TechPro',
    logo: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=100',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'StyleMax',
    logo: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=100',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  }
]

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones Pro',
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
    price: 299.99,
    comparePrice: 399.99,
    category: 'Electronics',
    brand: 'TechPro',
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 25,
    rating: 4.8,
    reviewCount: 124,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    isActive: true,
    tags: ['wireless', 'headphones', 'premium']
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking with GPS, heart rate monitoring, and smartphone integration.',
    price: 199.99,
    category: 'Electronics',
    brand: 'TechPro',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/437038/pexels-photo-437038.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 15,
    rating: 4.6,
    reviewCount: 89,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    isActive: true,
    tags: ['smartwatch', 'fitness', 'gps']
  },
  {
    id: '3',
    name: 'Designer Handbag',
    description: 'Elegant leather handbag with premium craftsmanship and timeless design.',
    price: 149.99,
    comparePrice: 199.99,
    category: 'Fashion',
    brand: 'StyleMax',
    images: [
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 8,
    rating: 4.9,
    reviewCount: 45,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    isActive: true,
    tags: ['handbag', 'leather', 'designer']
  },
  {
    id: '4',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable organic cotton t-shirt with sustainable materials and modern fit.',
    price: 29.99,
    category: 'Fashion',
    brand: 'StyleMax',
    images: [
      'https://images.pexels.com/photos/1144176/pexels-photo-1144176.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 50,
    rating: 4.3,
    reviewCount: 67,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    isActive: true,
    tags: ['t-shirt', 'organic', 'cotton']
  }
]

export const mockBanners: Banner[] = [
  {
    id: '1',
    title: 'Summer Sale',
    subtitle: 'Up to 50% off on selected items',
    image: 'https://images.pexels.com/photos/974911/pexels-photo-974911.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '/products',
    isActive: true,
    order: 1
  },
  {
    id: '2',
    title: 'New Electronics',
    subtitle: 'Discover the latest tech gadgets',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '/products?category=electronics',
    isActive: true,
    order: 2
  }
]

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    email: 'customer@example.com',
    name: 'John Doe',
    role: 'customer',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  }
]

export const mockOrders: Order[] = [
  {
    id: '1',
    userId: '2',
    items: [
      {
        productId: '1',
        productName: 'Wireless Headphones Pro',
        quantity: 1,
        price: 299.99,
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=200'
      }
    ],
    total: 299.99,
    status: 'delivered',
    shippingAddress: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'customer@example.com',
      phone: '+1234567890',
      address: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'US'
    },
    paymentMethod: 'stripe',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  }
]