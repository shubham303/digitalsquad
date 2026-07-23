import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow .mdx pages to be served as routes
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  reactStrictMode: true,
  images: {
    // The original site hosts all imagery on the Webflow CDN. We reference these
    // URLs directly so images render without re-hosting 100s of assets.
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.prod.website-files.com' },
      { protocol: 'https', hostname: 'assets-global.website-files.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

const withMDX = createMDX({
  options: {
    extension: /\.(md|mdx)$/,
  },
})

export default withMDX(nextConfig)
