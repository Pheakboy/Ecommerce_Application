import { Product, Category, Brand, Banner, Order } from '../types'

export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    description: 'Latest gadgets and electronic devices',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800',
    isActive: true
  },
  {
    id: '2',
    name: 'Fashion',
    description: 'Trendy clothing and accessories',
    image: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg?auto=compress&cs=tinysrgb&w=800',
    isActive: true
  },
  {
    id: '3',
    name: 'Home & Garden',
    description: 'Everything for your home and garden',
    image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
    isActive: true
  },
  {
    id: '4',
    name: 'Sports',
    description: 'Sports equipment and fitness gear',
    image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=800',
    isActive: true
  }
]

export const mockBrands: Brand[] = [
  { id: '1', name: 'TechPro', isActive: true },
  { id: '2', name: 'StyleMax', isActive: true },
  { id: '3', name: 'HomeComfort', isActive: true },
  { id: '4', name: 'FitLife', isActive: true }
]

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Canceling Headphones',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.',
    price: 299.99,
    originalPrice: 399.99,
    category: 'Electronics',
    brand: 'TechPro',
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 25,
    rating: 4.8,
    reviewCount: 124,
    isActive: true,
    isFeatured: true,
    tags: ['wireless', 'headphones', 'premium', 'noise-canceling'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking with GPS, heart rate monitoring, sleep tracking, and smartphone integration. Water-resistant design for all activities.',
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
    isActive: true,
    isFeatured: true,
    tags: ['smartwatch', 'fitness', 'gps', 'health'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Premium Leather Handbag',
    description: 'Elegant genuine leather handbag with premium craftsmanship and timeless design. Multiple compartments for organization.',
    price: 149.99,
    originalPrice: 199.99,
    category: 'Fashion',
    brand: 'StyleMax',
    images: [
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 8,
    rating: 4.9,
    reviewCount: 45,
    isActive: true,
    isFeatured: false,
    tags: ['handbag', 'leather', 'designer', 'premium'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable organic cotton t-shirt with sustainable materials and modern fit. Available in multiple colors.',
    price: 29.99,
    category: 'Fashion',
    brand: 'StyleMax',
    images: [
      'https://images.pexels.com/photos/1144176/pexels-photo-1144176.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 50,
    rating: 4.3,
    reviewCount: 67,
    isActive: true,
    isFeatured: false,
    tags: ['t-shirt', 'organic', 'cotton', 'sustainable'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '5',
    name: 'Modern Coffee Table',
    description: 'Sleek modern coffee table with tempered glass top and solid wood legs. Perfect centerpiece for any living room.',
    price: 249.99,
    category: 'Home & Garden',
    brand: 'HomeComfort',
    images: [
      'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 12,
    rating: 4.7,
    reviewCount: 32,
    isActive: true,
    isFeatured: true,
    tags: ['furniture', 'coffee-table', 'modern', 'glass'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '6',
    name: 'Yoga Mat Pro',
    description: 'Professional-grade yoga mat with superior grip and cushioning. Eco-friendly materials and non-slip surface.',
    price: 79.99,
    originalPrice: 99.99,
    category: 'Sports',
    brand: 'FitLife',
    images: [
      'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 30,
    rating: 4.5,
    reviewCount: 78,
    isActive: true,
    isFeatured: false,
    tags: ['yoga', 'fitness', 'mat', 'eco-friendly'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '7',
    name: 'Wireless Gaming Mouse',
    description: 'High-precision wireless gaming mouse with RGB lighting, programmable buttons, and ultra-fast response time.',
    price: 89.99,
    originalPrice: 119.99,
    category: 'Electronics',
    brand: 'TechPro',
    images: [
      'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 40,
    rating: 4.4,
    reviewCount: 156,
    isActive: true,
    isFeatured: true,
    tags: ['gaming', 'mouse', 'wireless', 'rgb'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '8',
    name: 'Minimalist Desk Lamp',
    description: 'Sleek LED desk lamp with adjustable brightness, USB charging port, and modern minimalist design.',
    price: 59.99,
    category: 'Home & Garden',
    brand: 'HomeComfort',
    images: [
      'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    stock: 22,
    rating: 4.6,
    reviewCount: 93,
    isActive: true,
    isFeatured: false,
    tags: ['lamp', 'led', 'desk', 'minimalist'],
    createdAt: '2024-01-01T00:00:00Z'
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
  },
  {
    id: '3',
    title: 'Fashion Forward',
    subtitle: 'Trending styles for every season',
    image: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '/products?category=fashion',
    isActive: true,
    order: 3
  }
]

export const mockOrders: Order[] = [
  {
    id: '1',
    userId: '2',
    items: [
      {
        productId: '1',
        productName: 'Wireless Noise-Canceling Headphones',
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