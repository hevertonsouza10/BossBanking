import type { Metadata } from 'next';
import { Suspense } from 'react';
import LoanPortal from '@/components/portal/LoanPortal';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Empréstimos e créditos',
  description: 'Encontre a solução de crédito ideal para você e faça sua solicitação com a Boss Ledger.',
});

export default function SolicitacoesDeCreditoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050505]" />}>
      <LoanPortal />
    </Suspense>
  );
}
