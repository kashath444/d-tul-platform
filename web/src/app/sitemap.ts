import { MetadataRoute } from 'next';
import { TOOLS, PRODUCTS, BLOG_POSTS } from '@/data/registry';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://d-tul.com';

  const toolPaths = TOOLS.map((tool) => ({
    url: `${baseUrl}/assessments/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const productPaths = PRODUCTS.map((product) => ({
    url: `${baseUrl}/resources#${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const postPaths = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/journal/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/assessments`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/journal`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...toolPaths,
    ...productPaths,
    ...postPaths,
  ];
}
