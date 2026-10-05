import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/site/ui/Container';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Obrigado',
  description: 'Recebemos suas informações. Em breve, a equipe Boss Ledger entrará em contato.',
});

export default function ObrigadoPage() {
  return (
    <main className="relative flex min-h-[calc(100svh-100px)] items-center overflow-hidden bg-[#050505] py-20 text-white md:py-28">
      <Container className="relative flex justify-center">
        <section className="w-full max-w-xl border-y border-white/[0.12] px-5 py-10 text-center sm:px-10 sm:py-14">
          <Image
            src="/brand/LOGO%20BOSS%20LEDGER%20horizontall%20editavel%20c%C3%B3pia%209-webp.webp"
            alt="Boss Ledger"
            width={1272}
            height={389}
            priority
            className="mx-auto h-auto w-full max-w-[15rem] object-contain"
          />

          <div className="mx-auto mt-8 h-px w-16 bg-[#ddb25f]" />
          <p className="mt-8 text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-[#ddb25f]">Mensagem recebida</p>
          <h1 className="mx-auto mt-4 max-w-lg text-3xl leading-[1.02] tracking-[-0.05em] text-[#f7f3ea] sm:text-5xl" style={{ fontFamily: 'var(--font-display)' }}>
            Obrigado por preencher o formulário.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/60 sm:text-base">
            Em breve, nossa equipe entrará em contato para entender seu momento e apresentar os próximos passos.
          </p>

          <Link href="/" className="lux-button lux-button-gold mx-auto mt-8 inline-flex min-h-[3rem] px-6 py-3.5 text-[0.61rem] tracking-[0.22em]">
            Voltar para a Home <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>
      </Container>
    </main>
  );
}
