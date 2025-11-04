/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', 'politisense.vercel.app']
    },
    optimizePackageImports: [
      'd3',
      '@heroicons/react',
      'framer-motion'
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.instagram.com',
      },
      {
        protocol: 'https',
        hostname: '**.twimg.com',
      },
      {
        protocol: 'https',
        hostname: 'pbs.twimg.com',
      }
    ],
  },
  env: {
    NEXT_PUBLIC_API_BASE: process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000/api',
    LARAVEL_API_BASE: process.env.LARAVEL_API_BASE || 'http://localhost:8000/api',
  },
  // Static Export untuk Vercel
  output: process.env.VERCEL ? 'standalone' : undefined,
  
  // Optimizations
  compress: true,
  poweredByHeader: false,
  
  // Headers untuk CORS dan security
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
        ],
      },
    ];
  },
};

export default nextConfig;
