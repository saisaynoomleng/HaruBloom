import type { MetadataRoute } from 'next';
import { sanityFetch } from '@/sanity/lib/live';
import { ALL_COMPANY_PAGES } from '@/sanity/lib/queries';

const BASE_URL = 'https://harubloom.space';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data: pages } = await sanityFetch({
    query: ALL_COMPANY_PAGES,
    stega: false,
    perspective: 'published',
  });

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date('2026/11/19'),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/about-us`,
      lastModified: new Date('2026/11/18'),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/bloom`,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/contact-us`,
      lastModified: new Date('2026/11/19'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/blogs`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/faqs`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/testimonials`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/pricing`,
      lastModified: new Date('2026/11/19'),
      changeFrequency: 'yearly',
      priority: 1,
    },
  ];

  const companyPages: MetadataRoute.Sitemap = pages.map((page) => ({
    url: `${BASE_URL}/company/${page.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...companyPages];
}
