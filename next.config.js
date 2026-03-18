/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: [
    'localhost',
    '*.localhost',
    '127.0.0.1',
    '0.0.0.0',
    '192.168.*.*',
    '10.*.*.*',
    '172.16.*.*',
  ],
}

module.exports = nextConfig
