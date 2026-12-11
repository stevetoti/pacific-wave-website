import { MetadataRoute } from 'next';
import { getPublishedPosts } from '@/lib/blog';
import { servicePages } from '@/lib/service-pages';
import { projectCaseStudies } from '@/lib/project-case-studies';

// Built on every request: on Next.js 16 a sitemap's `revalidate` never reaches Vercel's cache,
// so the file froze at release time and new articles never appeared. Google fetches it rarely.
export const dynamic = 'force-dynamic';

const baseUrl = 'https://pacificwavedigital.com';

const staticPages: MetadataRoute.Sitemap = [
  { url: `${baseUrl}/training-center/programs/full-ai-business-program`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${baseUrl}/training-center/programs/vanuatu-november-2026`, changeFrequency: "weekly", priority: 0.8 },
  ...projectCaseStudies.map(project => ({ url: `${baseUrl}/portfolio/${project.slug}`, lastModified: new Date('2026-10-17'), changeFrequency: 'monthly' as const, priority: 0.7 })),
  { url: `${baseUrl}/portfolio/pwd-training-centre`, lastModified: new Date('2026-10-17'), changeFrequency: 'monthly', priority: 0.7 },
  { url: `${baseUrl}/training-center/programs/one-on-one-mentorship`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/training-center/programs/how-to-start-a-profitable-business`, changeFrequency: 'monthly', priority: 0.7 },
  { url: `${baseUrl}/training-center`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${baseUrl}/vanuatu-training`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${baseUrl}/affiliates`, changeFrequency: 'monthly', priority: 0.6 },
  {
    url: baseUrl,
    lastModified: new Date('2026-10-17'),
    changeFrequency: 'daily',
    priority: 1,
  },
  {
    url: `${baseUrl}/services`,
    lastModified: new Date('2026-10-17'),
    changeFrequency: 'weekly',
    priority: 0.9,
  },
  // Dedicated service pages for commercial keywords (see src/lib/service-pages.ts).
  ...servicePages.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(service.slug === 'web-design' ? '2026-10-19' : '2026-10-17'),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  })),
  {
    url: `${baseUrl}/products`,
    lastModified: new Date('2026-10-17'),
    changeFrequency: 'weekly',
    priority: 0.8,
  },
  {
    url: `${baseUrl}/about`,
    lastModified: new Date('2026-10-17'),
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    url: `${baseUrl}/portfolio`,
    lastModified: new Date('2026-10-17'),
    changeFrequency: 'weekly',
    priority: 0.8,
  },
  {
    url: `${baseUrl}/blog`,
    lastModified: new Date('2026-10-17'),
    changeFrequency: 'daily',
    priority: 0.9,
  },
  {
    url: `${baseUrl}/contact`,
    lastModified: new Date('2026-10-17'),
    changeFrequency: 'monthly',
    priority: 0.7,
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch every published blog post from Supabase (same source as
  // /blog/sitemap.xml) so /blog/<slug> entries stay in sync automatically.
  let blogPosts: MetadataRoute.Sitemap = [];
  try {
    const posts = await getPublishedPosts();
    blogPosts = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updated_at || post.created_at),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));
  } catch (error) {
    // Graceful fallback: on any fetch failure, still emit the static pages.
    console.error('sitemap: failed to fetch blog posts, emitting static pages only:', error);
  }

  return [...staticPages, ...blogPosts];
}
