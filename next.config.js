/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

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
