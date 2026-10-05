import type { Metadata } from 'next';
import { DM_Sans, Inter } from 'next/font/google';
import './globals.css';
import Preloader from '@/components/Preloader';
import ChatbotMaker from '@/components/site/integrations/ChatbotMaker';
import GoogleTagManager from '@/components/site/integrations/GoogleTagManager';
import CookieConsentGate from '@/components/site/layout/CookieConsentGate';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'https://bossledger.com.br'),
  applicationName: 'Boss Ledger',
  robots: { index: true, follow: true },
  title: {
    default: 'Boss Ledger | Inovação e agilidade para acelerar sua empresa',
    template: '%s | Boss Ledger',
  },
  description:
    'Soluções financeiras, crédito, conta e inteligência para apoiar o crescimento e a operação de empresas.',
  icons: {
    icon: '/brand/logo%20simples.svg',
    shortcut: '/brand/logo%20simples.svg',
    apple: '/brand/logo%20simples.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Boss Ledger',
    title: 'Boss Ledger | Inovação e agilidade para acelerar sua empresa',
    description:
      'Soluções financeiras, crédito, conta e inteligência para apoiar o crescimento e a operação de empresas.',
    images: [
      {
        url: '/brand/boss-ledger-logo.svg',
        alt: 'Logo da Boss Ledger',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Boss Ledger | Inovação e agilidade para acelerar sua empresa',
    description:
      'Soluções financeiras, crédito, conta e inteligência para apoiar o crescimento e a operação de empresas.',
    images: ['/brand/boss-ledger-logo.svg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${inter.variable} ${dmSans.variable}`}>
      <head>
        <link rel="preconnect" href="https://player.vimeo.com" />
        <link rel="preconnect" href="https://f.vimeocdn.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://player.vimeo.com" />
        <link rel="dns-prefetch" href="https://f.vimeocdn.com" />
      </head>
      <body className="bg-obsidian text-white antialiased">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute h-0 w-0 opacity-0"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="glass-distortion" x="0" y="0" width="100%" height="100%" filterUnits="objectBoundingBox">
            <feTurbulence type="fractalNoise" baseFrequency="0.003 0.006" numOctaves="1" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="24" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <Preloader />
        <GoogleTagManager />
        <ChatbotMaker />
        <CookieConsentGate />
        {children}
      </body>
    </html>
  );
}
