/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'oifwabkgnjlvkyhqpndw.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },

  allowedDevOrigins: [
    'localhost',
    '*.localhost',
    '127.0.0.1',

    // 🔥 clave para ngrok
    '*.ngrok-free.app',
    '*.ngrok.io',
  ],
}

module.exports = nextConfig
