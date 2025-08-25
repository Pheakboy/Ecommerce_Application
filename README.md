# EcomStore - Modern eCommerce Platform

A full-featured, production-ready eCommerce application built with Next.js 14, Tailwind CSS, and Supabase.

## Features

### Customer Features
- 🏠 **Modern Homepage** - Dynamic banners, featured products, and category previews
- 🔍 **Advanced Search** - Real-time search with filters and sorting
- 🛒 **Shopping Cart** - Add, remove, and update items with real-time total calculation
- 💳 **Secure Checkout** - Stripe and PayPal payment integration
- 👤 **User Accounts** - Registration, login, profile management, order history
- ⭐ **Reviews & Ratings** - Product reviews with rating system
- 💕 **Wishlist** - Save favorite products
- 📱 **Responsive Design** - Optimized for mobile, tablet, and desktop

### Admin Features
- 📊 **Admin Dashboard** - Comprehensive overview with analytics
- 📦 **Product Management** - Add, edit, delete products with image uploads
- 🏷️ **Category & Brand Management** - Dynamic organization system
- 📋 **Order Management** - Track and update order status
- 👥 **User Management** - Manage customers and admin accounts
- 🎨 **Banner Management** - Upload and manage homepage banners
- 🎫 **Coupon System** - Create and manage discount codes
- ⭐ **Review Moderation** - Approve and manage product reviews

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **State Management**: Zustand
- **Payments**: Stripe (setup required)
- **Image Storage**: Supabase Storage
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key
   - `STRIPE_SECRET_KEY`: Your Stripe secret key

4. **Set up Supabase**
   - Create a new Supabase project
   - Use the provided SQL migration files to set up your database schema
   - Configure authentication settings

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## Database Setup

The application uses Supabase as the database. You'll need to:

1. Create tables for products, categories, brands, orders, users, reviews, etc.
2. Set up Row Level Security (RLS) policies
3. Configure authentication

## Payment Integration

### Stripe Setup

1. Create a Stripe account at https://stripe.com
2. Get your API keys from the Stripe dashboard
3. Add the keys to your environment variables
4. Configure webhooks for order processing

### PayPal Setup (Optional)

1. Create a PayPal developer account
2. Get your client ID
3. Add to environment variables

## Deployment

### Frontend (Vercel)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy

### Database (Supabase)

Supabase projects are automatically hosted. Just ensure your environment variables point to your production Supabase instance.

## Project Structure

```
├── app/                    # Next.js 14 app directory
│   ├── admin/             # Admin panel pages
│   ├── cart/              # Shopping cart
│   ├── products/          # Product pages
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   ├── ui/               # UI components
│   └── layout/           # Layout components
├── lib/                   # Utilities and configurations
│   ├── types.ts          # TypeScript types
│   ├── utils.ts          # Utility functions
│   ├── store.ts          # Zustand store
│   └── supabase.ts       # Supabase client
└── public/               # Static assets
```

## Key Features Explained

### State Management
Uses Zustand for lightweight, performant state management with persistence for cart and user data.

### Authentication
Implements Supabase Auth with email/password authentication and role-based access control.

### Database Design
Structured with proper relationships between products, categories, orders, and users with RLS policies.

### Payment Processing
Integrated with Stripe for secure payment processing with webhook support for order fulfillment.

### Admin Panel
Comprehensive admin interface for managing all aspects of the eCommerce store without code changes.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@ecomstore.com or join our Slack channel.