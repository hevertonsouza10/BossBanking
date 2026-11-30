import Link from 'next/link';
import Container from '@/components/site/ui/Container';
import ManageCookiesButton from '@/components/site/layout/ManageCookiesButton';

type FooterIconProps = {
  className?: string;
};

type GoldIconFrameProps = FooterIconProps & {
  gradientId: string;
  viewBox?: string;
  children: (fill: string) => React.ReactNode;
};

function GoldIconFrame({
  className,
  gradientId,
  viewBox = '0 0 24 24',
  children,
}: GoldIconFrameProps) {
  const fill = `url(#${gradientId}-fill)`;

  return (
    <svg
      viewBox={viewBox}
      width="24"
      height="24"
      className={className}
      aria-hidden="true"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={`${gradientId}-fill`} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f7e49f" />
          <stop offset="0.48" stopColor="#ddb25f" />
          <stop offset="1" stopColor="#b8862e" />
        </linearGradient>
        <filter id={`${gradientId}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1.25" stdDeviation="1.4" floodColor="#000000" floodOpacity="0.28" />
        </filter>
      </defs>
      <g filter={`url(#${gradientId}-shadow)`}>{children(fill)}</g>
    </svg>
  );
}

function PhoneGoldIcon({ className }: FooterIconProps) {
  return (
    <GoldIconFrame className={className} gradientId="footer-phone">
      {(fill) => (
        <>
          <rect x="6" y="2.25" width="12" height="19.5" rx="3" fill={fill} />
          <rect x="8.25" y="5" width="7.5" height="10.5" rx="1.15" fill="#0b0b0c" opacity="0.62" />
          <circle cx="12" cy="18.55" r="1.05" fill="#0b0b0c" opacity="0.78" />
        </>
      )}
    </GoldIconFrame>
  );
}

function WalletGoldIcon({ className }: FooterIconProps) {
  return (
    <GoldIconFrame className={className} gradientId="footer-wallet">
      {(fill) => (
        <>
          <path
            d="M7.2 4h9.45c1.15 0 2.02.96 1.82 2.09L18.35 7H8.05c-1.41 0-2.55 1.13-2.55 2.53V6.7C5.5 5.2 6.17 4 7.2 4Z"
            fill={fill}
          />
          <rect x="4" y="7" width="16.75" height="11" rx="2.7" fill={fill} />
          <path d="M14.4 10.1H20v4.8h-5.6a2.4 2.4 0 1 1 0-4.8Z" fill="#0b0b0c" opacity="0.58" />
          <circle cx="16.2" cy="12.5" r="0.92" fill={fill} />
        </>
      )}
    </GoldIconFrame>
  );
}

function WhatsAppGoldIcon({ className }: FooterIconProps) {
  return (
    <GoldIconFrame className={className} gradientId="footer-whatsapp">
      {(fill) => (
        <>
          <path
            d="M12 2.8c-5.18 0-9.2 3.93-9.2 8.88 0 1.94.62 3.72 1.77 5.15L3.6 21.2l4.46-1.16c1.18.61 2.49.94 3.94.94 5.17 0 9.2-3.93 9.2-8.88 0-4.98-4.03-8.9-9.2-8.9Z"
            fill={fill}
          />
          <path
            d="M15.82 13.63c-.19-.1-1.13-.54-1.3-.6-.18-.06-.31-.1-.44.1-.13.18-.5.6-.62.72-.11.12-.24.14-.44.04-.2-.1-.87-.3-1.64-.95-.61-.51-1.02-1.15-1.14-1.35-.11-.18-.01-.28.08-.39.08-.08.19-.2.29-.32.09-.1.12-.18.18-.3.07-.12.04-.23-.01-.32-.05-.1-.45-1.08-.62-1.47-.15-.38-.32-.35-.44-.35h-.38c-.13 0-.35.05-.52.24-.18.19-.68.68-.68 1.63 0 .95.69 1.88.78 2.02.1.13 1.35 2.15 3.34 2.95 1.99.81 1.99.54 2.35.5.36-.04 1.16-.48 1.32-.96.16-.47.16-.87.11-.95-.05-.08-.18-.12-.38-.22Z"
            fill="#0b0b0c"
            opacity="0.88"
          />
        </>
      )}
    </GoldIconFrame>
  );
}

function FacebookGoldIcon({ className }: FooterIconProps) {
  return (
    <GoldIconFrame className={className} gradientId="footer-facebook">
      {(fill) => (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5.2" fill={fill} />
          <path
            d="M13.9 20v-5.3h1.84l.3-2.17H13.9v-1.38c0-.63.17-1.06 1.08-1.06h1.16V8.12c-.2-.03-.9-.09-1.72-.09-1.7 0-2.87 1.05-2.87 2.96v1.5h-1.8v2.17h1.8V20h2.35Z"
            fill="#0b0b0c"
            opacity="0.86"
          />
        </>
      )}
    </GoldIconFrame>
  );
}

function InstagramGoldIcon({ className }: FooterIconProps) {
  return (
    <GoldIconFrame className={className} gradientId="footer-instagram">
      {(fill) => (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5.4" fill={fill} />
          <rect x="7.1" y="7.1" width="9.8" height="9.8" rx="2.8" stroke="#0b0b0c" strokeWidth="2" />
          <circle cx="12" cy="12" r="2.45" stroke="#0b0b0c" strokeWidth="2" />
          <circle cx="16.75" cy="7.35" r="1.05" fill="#0b0b0c" />
        </>
      )}
    </GoldIconFrame>
  );
}

function XGoldIcon({ className }: FooterIconProps) {
  return (
    <GoldIconFrame className={className} gradientId="footer-x">
      {(fill) => (
        <>
          <circle cx="12" cy="12" r="9.15" fill={fill} />
          <path
            d="M8.18 6.7h2.63l2.53 3.43 2.73-3.43h1.7l-3.6 4.53 4.14 5.63h-2.63l-2.83-3.85-3.07 3.85H8.1l3.97-4.97L8.18 6.7Z"
            fill="#0b0b0c"
            opacity="0.88"
          />
        </>
      )}
    </GoldIconFrame>
  );
}

const navigationLinks = [
  { label: 'Sobre', href: '/conheca-nossa-fintech' },
  { label: 'Executivos', href: '/executivos' },
  { label: 'Produtos', href: '/operacoes-estruturadas' },
  { label: 'Empréstimos e crédito', href: '/solicitacoes-de-credito' },
  { label: 'Dúvidas', href: '/contato' },
  { label: 'Notícias', href: '/noticias-boss' },
];


function TikTokGoldIcon({ className }: FooterIconProps) {
  return (
    <GoldIconFrame className={className} gradientId="footer-tiktok">
      {(fill) => (
        <path
          d="M14.45 4.2h2.45c.26 1.65 1.15 2.72 2.7 3.2v2.55a6.8 6.8 0 0 1-2.7-.84v5.05a5.6 5.6 0 1 1-4.7-5.53v2.64a2.85 2.85 0 1 0 2.25 2.78V4.2Z"
          fill={fill}
        />
      )}
    </GoldIconFrame>
  );
}

function YouTubeGoldIcon({ className }: FooterIconProps) {
  return (
    <GoldIconFrame className={className} gradientId="footer-youtube">
      {(fill) => (
        <>
          <rect x="3" y="5.5" width="18" height="13" rx="4" fill={fill} />
          <path d="m10.2 9 5.2 3.5-5.2 3.5V9Z" fill="#0b0b0c" opacity="0.86" />
        </>
      )}
    </GoldIconFrame>
  );
}

function LinkedInGoldIcon({ className }: FooterIconProps) {
  return (
    <GoldIconFrame className={className} gradientId="footer-linkedin">
      {(fill) => (
        <>
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill={fill} />
          <circle cx="8" cy="8" r="1.25" fill="#0b0b0c" />
          <path d="M6.8 10.2h2.4V17H6.8v-6.8Zm4 0h2.3v.93c.62-.75 1.42-1.2 2.55-1.2 2.08 0 3.55 1.34 3.55 4.2V17h-2.4v-2.55c0-1.24-.45-2.08-1.58-2.08-1.1 0-1.62.75-1.62 2.08V17h-2.4v-6.8Z" fill="#0b0b0c" opacity="0.86" />
        </>
      )}
    </GoldIconFrame>
  );
}
const socialLinks = [
  { label: 'WhatsApp', href: 'https://wa.me/555121659459', icon: WhatsAppGoldIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/sejabossledger', icon: FacebookGoldIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/sejabossledger', icon: InstagramGoldIcon },
  { label: 'X', href: 'https://x.com/sejabossledger', icon: XGoldIcon },
  { label: 'TikTok', href: 'https://www.tiktok.com/@sejabossoficial', icon: TikTokGoldIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/@sejabossledger', icon: YouTubeGoldIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/sejabossoficial', icon: LinkedInGoldIcon },
];

const policyLinks = [
  { label: 'Termos de Cookies', href: '/termos-de-cookies' },
  { label: 'Privacidade e Dados', href: '/compliance/privacidade-e-protecao-de-dados' },
  { label: 'Nossas Políticas', href: '/compliance/nossas-politicas' },
  { label: 'Segurança Cibernética', href: '/compliance/seguranca-cibernetica' },
  { label: 'Anticorrupção', href: '/compliance/politica-anticorrupcao' },
];

const storeLinks = [
  {
    label: 'Google Play',
    href: 'https://play.google.com/store/apps/details?id=br.com.idez.bossbanking',
    eyebrow: 'Disponível no',
    icon: PhoneGoldIcon,
  },
  {
    label: 'App Store',
    href: 'https://apps.apple.com/br/app/boss-banking/id6755701201',
    eyebrow: 'Baixar na',
    icon: WalletGoldIcon,
  },
];

const legalDisclaimer =
  'Este material foi elaborado pela BOSS LEDGER S/A - 53314245000150, marca Boss Ledger ("Boss Ledger"), e possui caráter meramente informativo, não constituindo oferta, recomendação e/ou garantia de contratação dos produtos e serviços aqui mencionados. Todo conteúdo deste material está sujeito às análises internas de elegibilidade, crédito, compliance e cadastro, além de não configurar recomendação quanto à manutenção, compra ou venda de ativos financeiros e valores mobiliários. Os prazos, taxas, benefícios e demais condições aqui contidos são meramente indicativos e poderão ser alterados sem aviso prévio. Quaisquer condições promocionais aqui previstas poderão ser alteradas, suspensas ou canceladas a qualquer tempo, sem necessidade de prévia ciência ou concordância do cliente. A Boss Ledger não se responsabiliza por endividamentos, prejuízos diretos ou indiretos, que decorram da utilização deste material. Eventuais ativos, operações, fundos e/ou instrumentos financeiros discutidos neste material podem não ser adequados para todos os clientes. Este material não considera objetivos, situação financeira ou necessidades específicas de qualquer cliente. Antes de tomar qualquer decisão de investimento e/ou contratação de produtos e serviços aqui mencionados, recomenda-se a obtenção de orientação financeira independente. Desempenhos anteriores não são necessariamente indicativos de resultados futuros. Investimentos em mercados financeiros e de capitais estão sujeitos a riscos, inclusive de perda superior ao valor do capital investido. Em caso de conflito entre os termos deste material e eventuais instrumentos contratuais, regulamentos ou condições específicas aplicáveis, estes últimos prevalecerão. Algumas operações estão sujeitas a cobranças. Este material é destinado à circulação exclusiva para a rede de relacionamento da Boss Ledger, não podendo ser reproduzido ou distribuído a terceiros sem consentimento prévio e expresso. O cliente consente com o uso de dados pela Boss Ledger nos termos de sua Política de Privacidade. Conforme exigências de regulamentação do Banco Central, informamos que a custódia de ativos desta instituição é realizada pela SWAP Instituição de Pagamento S.A. (COMPE 783) e/ou pela PAGME Instituição de Pagamento LTDA (COMPE 660), não estando os ativos em posse direta pela Boss Ledger S/A. Para mais informações sobre produtos, tabelas de custos operacionais e políticas de cobrança, entre em contato pelos canais oficiais: (51) 2165-9459, 0800 130 1212 e sac@bossledger.com.br.';

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050505]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,162,77,0.12),transparent_22%),radial-gradient(circle_at_82%_20%,rgba(255,255,255,0.06),transparent_18%),linear-gradient(180deg,rgba(10,10,10,0.96),rgba(4,4,4,1))]" />
      <Container className="relative py-3 md:py-4">
        <div className="relative px-2 py-3 sm:px-4 lg:px-6 lg:py-4">
          <div className="grid gap-6 xl:min-h-[30vh] xl:grid-cols-[0.82fr_0.56fr_0.78fr_0.92fr] xl:items-start">
            <div className="space-y-3 xl:pt-1 xl:pr-5">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#ddb25f]">Contato</p>
                <div className="max-w-[14rem] space-y-1.5 text-[0.84rem] leading-5 text-white/50 md:text-[0.86rem]">
                  <p>Av. Whilhelm Rotermund 124, Morro do Espelho</p>
                  <p>São Leopoldo/RS, CEP 93.030.135</p>
                  <p>(51) 2165-9459 | 0800 130 1212</p>
                  <Link href="mailto:contato@bossledger.com.br" className="transition hover:text-white/84">
                    contato@bossledger.com.br
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-3 xl:border-l xl:border-white/8 xl:pl-6">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#ddb25f]">Menu</p>
                <div className="grid gap-y-2.5 text-sm text-white/62 md:text-[0.93rem]">
                  {navigationLinks.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="whitespace-nowrap leading-none transition hover:translate-x-1 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 xl:border-l xl:border-white/8 xl:pl-6">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#ddb25f]">Políticas</p>
                <div className="grid max-w-[13rem] gap-y-2.5 text-sm text-white/42 md:text-[0.87rem]">
                  {policyLinks.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="whitespace-nowrap leading-none transition hover:text-white/78"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <ManageCookiesButton className="whitespace-nowrap text-left leading-none transition hover:text-white/78" />
                </div>
              </div>
            </div>

            <div className="space-y-4 xl:justify-self-end xl:border-l xl:border-white/8 xl:pl-6">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#ddb25f]">Aplicativo</p>
                <p className="max-w-[13rem] text-[0.98rem] font-medium leading-[1.02] tracking-[-0.04em] text-white md:text-[1.12rem]">
                  Baixe o app Boss.
                </p>
              </div>

              <div className="grid gap-2 sm:max-w-[13.75rem]">
                {storeLinks.map((store) => {
                  const Icon = store.icon;

                  return (
                    <Link
                      key={store.label}
                      href={store.href}
                      className="group soft-glass-pill relative flex items-center gap-3 rounded-[1rem] px-4 py-2.5 text-white transition hover:-translate-y-0.5 hover:border-white/18"
                    >
                      <Icon className="h-6 w-6 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                      <span className="block min-w-0">
                        <span className="block text-[0.56rem] uppercase tracking-[0.18em] text-white/42">{store.eyebrow}</span>
                        <span className="block text-[1rem] font-medium leading-none text-white/92">{store.label}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="space-y-2.5 pt-0.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#ddb25f]">Redes sociais</p>
                <div className="grid max-w-[13rem] grid-cols-4 gap-2.5">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={item.label}
                        className="group soft-glass-pill relative inline-flex h-10 w-10 items-center justify-center rounded-[0.9rem] border-white/8 transition hover:-translate-y-0.5 hover:border-white/16"
                      >
                        <Icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-105" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 h-px w-full bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.1),rgba(255,255,255,0))]" />

          <div className="mt-5 px-1 py-1 md:px-1 md:py-1">
            <div className="mb-2">
              <p className="text-[0.58rem] font-medium uppercase tracking-[0.26em] text-white/22">Informações Legais</p>
            </div>
            <p className="max-w-none text-[0.67rem] leading-5 text-white/50 md:text-[0.72rem] md:leading-5">
              {legalDisclaimer}
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-3 text-[0.72rem] text-white/30 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-white/24">&copy; 2025 por BOSS LEDGER S/A - 53314245000150.</div>
            <div className="text-white/24 lg:text-right">Todos os direitos reservados.</div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
