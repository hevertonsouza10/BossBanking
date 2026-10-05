import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import BlogIndex from '@/components/site/sections/BlogIndex';
import { getAllCategories, getAllPosts } from '@/lib/cms/content-repository';

export const metadata: Metadata = createPageMetadata({
  title: 'Blog Boss Ledger',
  description: 'Conteúdos sobre finanças, negócios, benefícios, cartões e inteligência financeira.',
});

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getAllPosts(), getAllCategories()]);

  return <BlogIndex posts={posts} categories={categories} />;
}
