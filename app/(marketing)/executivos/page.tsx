import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Clock3, Linkedin } from 'lucide-react';
import Container from '@/components/site/ui/Container';
import Reveal from '@/components/site/ui/Reveal';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Executivos',
  description: 'Conheça os executivos que conduzem a experiência Boss Ledger.',
});

const pillars = [
  ['/images/executivos/icones/carteira.webp', 'Tempo para o que importa', 'Processos mais ágeis para você se dedicar ao crescimento do seu negócio.'],
  ['/images/executivos/icones/atendimento.webp', 'Atendimento humanizado', 'Relações de confiança que geram resultado.'],
  ['/images/executivos/icones/raio.svg', 'Decisões rápidas', 'Menos burocracia, mais agilidade.'],
  ['/images/executivos/icones/negocio.webp', 'Conhecimento do negócio', 'Entendemos o seu mercado para ir além.'],
  ['/images/executivos/icones/relacionamento.webp', 'Relacionamento de longo prazo', 'Parceria sólida para um crescimento sustentável.'],
];

function ExecutiveImage({ src = '/images/executivos/referencia.png', className = '', priority = false }: { src?: string; className?: string; priority?: boolean }) {
  return <Image src={src} alt="" fill priority={priority} sizes="(max-width: 1024px) 100vw, 62vw" className={`object-cover ${className}`} />;
}

function ExecutiveProfile({
  name,
  role,
  reverse = false,
  imageSrc,
  imageClassName = '',
  linkedinHref,
  children,
}: {
  name: string;
  role: string;
  reverse?: boolean;
  imageSrc?: string;
  imageClassName?: string;
  linkedinHref?: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <article className={`executive-profile grid min-h-[32rem] overflow-hidden border-y border-white/[0.08] lg:min-h-[36rem] lg:grid-cols-2 ${reverse ? 'lg:[direction:rtl]' : ''}`}>
        <div className="relative min-h-[23rem] overflow-hidden lg:min-h-0 lg:[direction:ltr]">
          <ExecutiveImage src={imageSrc} className={`executive-profile-photo opacity-75 grayscale-[0.2] ${imageClassName}`} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,4,4,0.12),rgba(4,4,4,0.88))] lg:bg-[linear-gradient(90deg,rgba(4,4,4,0.08),rgba(4,4,4,0.9))]" />
          <div className="absolute bottom-7 left-7 h-px w-20 bg-[#c9a24d]" />
        </div>
        <div className="executive-profile-copy flex flex-col justify-center bg-[#090909] px-7 py-12 lg:[direction:ltr] lg:px-16 lg:py-16">
          <span className="mb-6 text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-[#ddb25f]">{role}</span>
          <h2 className="max-w-xl text-4xl leading-[1] tracking-[-0.045em] text-[#f7f3ea] md:text-6xl" style={{ fontFamily: 'var(--font-display)' }}>{name}</h2>
          <div className="executive-profile-body mt-8 max-w-lg text-[0.95rem] text-white/62">{children}</div>
          {linkedinHref ? <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Link href={linkedinHref} target="_blank" rel="noreferrer" aria-label={`LinkedIn de ${name}`} className="lux-button lux-button-dark inline-flex min-h-[3rem] gap-2 px-5 py-3 text-[0.61rem] tracking-[0.2em]"><Linkedin className="h-3.5 w-3.5 text-[#ddb25f]" /> LinkedIn</Link>
          </div> : null}
        </div>
      </article>
    </Reveal>
  );
}

export default function ExecutivosPage() {
  return (
    <main className="relative overflow-hidden bg-[#050505] text-white">
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-[100px]">
        <div className="absolute inset-y-0 right-0 w-full lg:left-[38%] lg:w-[62%]">
          <ExecutiveImage src="/images/sala-boss-ledger.jpg" priority className="executive-hero-media opacity-65" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.94)_14%,rgba(5,5,5,0.42)_46%,rgba(5,5,5,0.12)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#050505_0%,transparent_32%,rgba(5,5,5,0.22)_100%)]" />
          <div className="absolute right-7 top-7 flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.28em] text-white/55 lg:right-12"><span className="h-1.5 w-1.5 rounded-full bg-[#ddb25f] shadow-[0_0_14px_rgba(221,178,95,0.8)]" /> Boss Ledger</div>
        </div>
        <Container className="relative flex min-h-[calc(100svh-100px)] w-full items-center py-10 md:py-14 lg:py-16">
          <Reveal className="relative z-10 max-w-xl py-4 lg:w-[47%] lg:py-0">
            <div className="mb-9 flex items-center gap-5 text-[0.84rem] font-semibold uppercase tracking-[0.34em] text-[#e6c27a]"><span className="h-px w-12 bg-[#c9a24d]/60" /><span>Quem cuida da sua operação</span></div>
            <h1 className="hero-title max-w-2xl font-semibold text-[3.25rem] leading-[0.91] tracking-[-0.065em] text-[#f7f3ea] sm:text-5xl md:text-6xl lg:text-[4.65rem]" style={{ fontFamily: 'var(--font-display)' }}>Conheça quem<br /><span className="font-semibold text-white">conduz</span><br /><span className="font-semibold text-white">a experiência Boss.</span></h1>
            <div className="executive-hero-line mt-8 pl-[4.75rem]"><p className="max-w-md text-[0.94rem] leading-7 text-white/68 md:text-base">Relacionamento, estratégia e decisões financeiras feitas por pessoas que entendem negócios.</p></div>
            <div className="mt-8 flex flex-wrap items-center gap-6"><Link href="/convites" className="lux-button lux-button-gold min-h-[3.25rem] px-7 py-4 text-[0.64rem] tracking-[0.24em]">Solicitar convite <ArrowUpRight className="h-4 w-4" /></Link></div>
          </Reveal>
          <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-white/55 md:bottom-10"><span className="h-10 w-px bg-gradient-to-b from-transparent via-[#ddb25f] to-[#ddb25f]" /><span className="flex items-center gap-3"><ArrowDown className="h-4 w-4 text-[#ddb25f]" /> Conheça a liderança</span></div>
        </Container>
      </section>

      <section className="border-b border-white/[0.08] bg-[#0a0a0a] py-20 md:py-28">
        <Container>
          <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.36em] text-[#ddb25f]">Experiência, relacionamento e visão de negócio.</p>
            <span className="mt-7 h-px w-14 bg-gradient-to-r from-transparent via-[#c9a24d] to-transparent" />
            <p className="mt-7 max-w-3xl text-3xl leading-[1.08] tracking-[-0.045em] text-white/90 md:text-5xl" style={{ fontFamily: 'var(--font-display)' }}>Na Boss Ledger, nossos executivos combinam experiência de mercado com uma compreensão profunda dos negócios que atendem.</p>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/55 md:text-base">Mais do que apresentar soluções, buscamos entender cada empresa, seus objetivos e seus desafios para construir relações duradouras e estratégias financeiras personalizadas.</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[#050505] pt-10 md:pt-20">
        <ExecutiveProfile name="Eduardo Bosqueroli" role="CEO & Founder" linkedinHref="https://www.linkedin.com/in/matheus-eduardo-d-bosquerolli-6a226a2aa/" imageSrc="/images/executivos/eduardo.png" imageClassName="executive-profile-photo-eduardo">
          <p>Com 15 anos de experiência, Eduardo atua na estruturação financeira, no relacionamento empresarial e no desenvolvimento de soluções para empresas.</p>
          <p>Uma visão estratégica para organizar decisões, proteger o patrimônio e criar caminhos sustentáveis para o crescimento de cada negócio.</p>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#ddb25f]">Especialidades</p>
          <ul className="executive-profile-list text-white/48"><li>Holdings</li><li>Offshores</li><li>Planejamento patrimonial</li><li>Banking corporativo</li></ul>
        </ExecutiveProfile>
        <ExecutiveProfile name="Thiago Benites" role="Executivo" linkedinHref="https://www.linkedin.com/in/thiago-benites-27a023170/" reverse imageSrc="/images/executivos/thiago-benites.jpeg" imageClassName="executive-profile-photo-benites">
          <p>Especialista em relacionamento empresarial e estruturação financeira para médias e grandes empresas.</p>
          <p>Atua lado a lado com os gestores para compreender a operação, identificar oportunidades e transformar necessidades financeiras em soluções práticas.</p>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#ddb25f]">Especialidades</p>
          <ul className="executive-profile-list text-white/48"><li>Superior em Segurança Pública</li><li>Bel. em Gestão Financeira</li></ul>
        </ExecutiveProfile>
        <ExecutiveProfile name="Christopher Lins" role="Executivo" linkedinHref="https://www.linkedin.com/in/christopherlins/" imageSrc="/images/executivos/christopher-lins.jpeg" imageClassName="executive-profile-photo-lins">
          <p>Administrador e executivo com sólida experiência em operações bancárias, rotinas financeiras, câmbio e gestão administrativa. Possui vivência em liderança de equipes, negociação e controle de processos corporativos, combinando rigor analítico, disciplina operacional e visão estratégica para otimizar fluxos e serviços no setor financeiro.</p>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#ddb25f]">Especializações</p>
          <ul className="executive-profile-list text-white/72"><li>Bel. em Administração de Empresas - UNINTER</li><li>Desenvolvimento de Times de Alta Performance e Liderança - Faculdade Sebrae</li><li>Inglês</li><li>Gestão de Infraestrutura de TI - FIAP</li><li>Big Data e Business Intelligence - FIAP</li></ul>
        </ExecutiveProfile>
      </section>

      <section className="relative overflow-hidden border-b border-white/[0.08] py-20 md:py-24"><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(201,162,77,0.12),transparent_36%)]" /><Container className="relative"><Reveal><p className="text-center text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-[#ddb25f]">Especialistas para cada desafio</p><h2 className="mx-auto mt-4 max-w-2xl text-center text-4xl leading-[1] tracking-[-0.05em] text-[#f7f3ea] md:text-6xl" style={{ fontFamily: 'var(--font-display)' }}>Tempo e Comunicação a seu favor.</h2><p className="mx-auto mt-6 max-w-xl text-center text-sm leading-7 text-white/55 md:text-base">Um TIME de Especialistas, com as competências certas para cada situação.</p></Reveal><div className="mt-12 grid divide-y divide-white/[0.12] border-y border-white/[0.12] md:mt-14 md:grid-cols-5 md:divide-x md:divide-y-0">{pillars.map(([icon, title, text], index) => <Reveal key={title as string} delay={index * 0.04}><div className="executive-pillar-card px-5 py-8 text-center md:px-6">{title === 'Tempo para o que importa' ? <Clock3 aria-hidden="true" className="mx-auto h-12 w-12 text-[#ddb25f]" strokeWidth={1.5} /> : <Image src={icon as string} alt="" width={56} height={56} className="mx-auto h-12 w-12 object-contain transition duration-500" />}<h3 className="mt-6 text-[1.2rem] font-bold leading-tight text-white/90">{title as string}</h3><p className="mt-2 text-xs leading-[1.2] text-white/42">{text as string}</p></div></Reveal>)}</div></Container></section>

      <section className="relative min-h-[25rem] overflow-hidden"><ExecutiveImage className="opacity-45" /><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.96),rgba(5,5,5,0.44),rgba(5,5,5,0.9))]" /><Container className="relative flex min-h-[25rem] items-center py-16"><Reveal><p className="text-[0.75rem] font-semibold uppercase tracking-[0.34em] text-[#ddb25f] md:text-sm">Mais tempo para o que importa</p><h2 className="mt-5 max-w-2xl text-4xl leading-[0.98] tracking-[-0.05em] text-[#f7f3ea] md:text-6xl" style={{ fontFamily: 'var(--font-display)' }}>Sua empresa merece um relacionamento que respeita o seu tempo.</h2><p className="mt-6 max-w-xl text-sm leading-7 text-white/65 md:text-base">Conte com especialistas que entendem o seu negócio, simplificam decisões e acompanham cada movimento.</p><Link href="/convites" className="lux-button lux-button-gold mt-8 inline-flex min-h-[3.3rem] px-7 py-4 text-[0.63rem] tracking-[0.24em]">Solicitar convite <ArrowUpRight className="h-4 w-4" /></Link></Reveal></Container></section>
    </main>
  );
}
