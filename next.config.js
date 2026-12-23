/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'accupartsmetal.com',
      },
      {
        protocol: 'http',
        hostname: 'accupartsmetal.com',
      },
    ],
  },
  async redirects() {
    return [
      { source: '/index.php', destination: '/', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/about.php', destination: '/about', permanent: true },
      { source: '/about-us.php', destination: '/about', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/products.php', destination: '/products', permanent: true },
      { source: '/product.php', destination: '/products', permanent: true },
      { source: '/quality.php', destination: '/quality', permanent: true },
      { source: '/contact.php', destination: '/contact', permanent: true },
      { source: '/contact-us.php', destination: '/contact', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
    ];
  },
};

module.exports = nextConfig;
