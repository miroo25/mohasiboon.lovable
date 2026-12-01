import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { FileText } from 'lucide-react';
import { getSiteContent, listJobs, listWpPosts, type WpPost } from '@/lib/site.functions';
import { articles, type Article } from '@/lib/portal-data';

export const jobsQuery = queryOptions({ queryKey: ['jobs'], queryFn: () => listJobs(), staleTime: 60_000 });
export const contentQuery = queryOptions({ queryKey: ['site-content'], queryFn: () => getSiteContent(), staleTime: 60_000 });
export const wpPostsQuery = queryOptions({ queryKey: ['wp-posts'], queryFn: () => listWpPosts(), staleTime: 60_000 });

export const WP_PREFIX = 'wp-';

export function wpToArticle(p: WpPost): Article {
  return {
    id: `${WP_PREFIX}${p.slug}`,
    title: p.title,
    category: p.category,
    tone: 'blue',
    icon: FileText,
    description: p.excerpt,
    author: p.author,
    initials: p.author.slice(0, 2),
    minutes: p.minutes,
    image: p.image,
  };
}

export function useJobs() {
  return useSuspenseQuery(jobsQuery).data;
}

export function useSiteText() {
  const { data } = useSuspenseQuery(contentQuery);
  return (key: string, fallback = '') => data[key]?.trim() || fallback;
}

/** WordPress categories that feed the careers page instead of the articles library. */
export const CAREER_JOB_CATS = ['توظيف', 'إعلانات توظيف', 'وظائف', 'Jobs', 'Hiring'];
export const CAREER_NEWS_CATS = ['أخبار الشركات', 'أخبار شركات', 'Company News'];
export type CareerKind = 'job' | 'news';
export function careerKind(p: WpPost): CareerKind | null {
  if (CAREER_JOB_CATS.includes(p.category)) return 'job';
  if (CAREER_NEWS_CATS.includes(p.category)) return 'news';
  return null;
}
export function useCareerPosts() {
  const { data } = useSuspenseQuery(wpPostsQuery);
  return data.flatMap(p => { const kind = careerKind(p); return kind ? [{ ...p, kind }] : []; });
}

/** WordPress articles first, followed by the built-in sample library. */
export function useAllArticles(): Article[] {
  const { data } = useSuspenseQuery(wpPostsQuery);
  return [...data.filter(p => !careerKind(p)).map(wpToArticle), ...articles];
}
