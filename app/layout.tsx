import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'EcomStore - Premium Online Shopping Experience',
  description: 'Discover amazing products with fast shipping and great prices. Your trusted online destination for quality goods.',
  keywords: 'ecommerce, online shopping, products, fashion, electronics, home',
  authors: [{ name: 'EcomStore Team' }],
  openGraph: {
    title: 'EcomStore - Premium Online Shopping Experience',
    description: 'Discover amazing products with fast shipping and great prices.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcomStore - Premium Online Shopping Experience',
    description: 'Discover amazing products with fast shipping and great prices.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Toaster 
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#333',
              color: '#fff',
            },
          }}
        />
      </body>
    </html>
  )
}