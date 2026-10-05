import type { Metadata } from 'next';

export const SITE_NAME = 'Boss Ledger';

type MetadataOptions = {
  title: string;
  description: string;
  type?: 'website' | 'article';
};

export function createPageMetadata({ title, description, type = 'website' }: MetadataOptions): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    openGraph: {
      type,
      title: fullTitle,
      description,
      siteName: SITE_NAME,
    },
    twitter: {
      card: 'summary',
      title: fullTitle,
      description,
    },
  };
}
