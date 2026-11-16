import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api', '/user', '/chat'],
    },
    sitemap: 'https://harubloom.space/sitemap.xml',
  };
}
