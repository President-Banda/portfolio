const pagesExport = process.env.PAGES_EXPORT === 'true'

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(pagesExport && {
    output: 'export',
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
    trailingSlash: true,
  }),
  images: {
    unoptimized: pagesExport,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.credly.com',
      },
    ],
  },
}

module.exports = nextConfig
