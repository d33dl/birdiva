import type { MetadataRoute } from 'next'

const SITE_URL = 'https://birdiva.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/product', '/solutions', '/service', '/clients', '/pricing', '/contact', '/terms', '/privacy']

  return pages.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.8,
  }))
}
