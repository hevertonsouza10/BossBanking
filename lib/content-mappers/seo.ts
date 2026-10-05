import type { Metadata } from 'next';
import type { BlogPost, Page } from '@/lib/cms/types';
import { createPageMetadata } from '@/lib/seo/metadata';

export function mapPageToSeo(page: Page): Metadata {
  return createPageMetadata({ title: page.seo.title, description: page.seo.description });
}

export function mapPostToSeo(post: BlogPost): Metadata {
  return createPageMetadata({ title: post.seo.title, description: post.seo.description, type: 'article' });
}
