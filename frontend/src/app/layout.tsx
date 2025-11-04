import './globals.css'
import { Inter } from 'next/font/google'
import { Providers } from './providers'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Platform Edukasi Literasi Politik',
  description: 'Platform pembelajaran interaktif untuk meningkatkan literasi politik dengan analisis sentimen dan deteksi bias',
  keywords: 'literasi politik, analisis sentimen, deteksi bias, edukasi politik, machine learning',
  authors: [{ name: 'Tim Pengembang' }],
  creator: 'Platform Edukasi Literasi Politik',
  publisher: 'Platform Edukasi Literasi Politik',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Platform Edukasi Literasi Politik',
    description: 'Platform pembelajaran interaktif untuk meningkatkan literasi politik',
    url: 'https://literasi-politik.com',
    siteName: 'Platform Edukasi Literasi Politik',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Platform Edukasi Literasi Politik',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Platform Edukasi Literasi Politik',
    description: 'Platform pembelajaran interaktif untuk meningkatkan literasi politik',
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <Providers>
          <div className="min-h-screen bg-gray-50">
            <Navigation />
            <main className="pt-16">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#22c55e',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
