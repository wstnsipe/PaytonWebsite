/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow external image domains for placeholder images during development.
    // Remove unused domains before production.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        // Google Sites images from the original paytontreeservice.com
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'lh4.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'lh5.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'lh6.googleusercontent.com',
      },
    ],
  },
}

export default nextConfig
