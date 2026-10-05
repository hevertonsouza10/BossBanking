import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';

export { default } from '../conheca-nossa-fintech/page';

export const metadata: Metadata = createPageMetadata({
  title: 'Conheça nossa agência',
  description: 'Conheça a história, a visão e a estrutura institucional da Boss Ledger.',
});
