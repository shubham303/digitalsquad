import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Digital Squad',
    short_name: 'Digital Squad',
    description: 'Singapore Digital Marketing and AI Agency',
    start_url: '/',
    display: 'standalone',
    background_color: '#fffdfa',
    theme_color: '#ed264b',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
