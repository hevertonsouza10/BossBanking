import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';

export { default } from '../consultoria-financeira/page';

export const metadata: Metadata = createPageMetadata({
  title: 'Consultoria financeira para empresas',
  description: 'Conheça a proposta de consultoria financeira da Boss Ledger para empresas.',
});
