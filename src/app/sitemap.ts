import type { MetadataRoute } from 'next';
import { sanityFetch } from '@/sanity/lib/live';
import { ALL_BLOGS_QUERY, ALL_COMPANY_PAGES } from '@/sanity/lib/queries';

const BASE_URL = 'https://harubloom.space';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data: company } = await sanityFetch({
    query: ALL_COMPANY_PAGES,
    stega: false,
    perspective: 'published',
  });

  const { data: blogs } = await sanityFetch({
    query: ALL_BLOGS_QUERY,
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
      lastModified: new Date('2026/11/20'),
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

  const companyPages: MetadataRoute.Sitemap = company.map((page) => ({
    url: `${BASE_URL}/company/${page.slug}`,
    lastModified: new Date('2026/11/18'),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const blogPages: MetadataRoute.Sitemap = blogs.map((page) => ({
    url: `${BASE_URL}/blogs/${page.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
    lastModified: new Date('2026/11/19'),
  }));

  return [...staticPages, ...companyPages, ...blogPages];
}
