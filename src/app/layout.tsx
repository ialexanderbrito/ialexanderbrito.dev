import { Analytics } from '@/components/analytics';
import { BackgroundPattern } from '@/components/background-pattern';
import { EasterEggs } from '@/components/easter-eggs';
import { Footer } from '@/components/footer';
import { JsonLd } from '@/components/json-ld';
import { Navbar } from '@/components/navbar';
import { ScrollToTopButton } from '@/components/scroll-to-top-button';
import { ThemeProvider } from '@/components/theme-provider';
import { ToasterProvider } from '@/components/toaster-provider';
import { siteConfig } from '@/config/site';
import { LanguageProvider } from '@/context/language-context';
import { getServerLocale } from '@/lib/locale';
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import NextTopLoader from 'nextjs-toploader';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s • ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  generator: 'Next.js',
  keywords: siteConfig.keywords,
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: 'technology',
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: [{ url: '/favicon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'profile',
    firstName: 'Alexander',
    username: siteConfig.username,
    locale: siteConfig.locale,
    alternateLocale: siteConfig.localeAlternate,
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.title,
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    site: '@ialexanderbrito',
    creator: '@ialexanderbrito',
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'format-detection': 'telephone=no',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const fontSans = Geist({ subsets: ['latin'], variable: '--font-sans' });
const fontMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' });

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getServerLocale();

  return (
    <html
      lang={locale === 'en' ? 'en' : 'pt-BR'}
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontMono.variable} font-sans`}
    >
      <head>
        <link
          rel="preconnect"
          href="https://sa-east-1.graphassets.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://sa-east-1.graphassets.com" />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLMs.txt — AI & Search Summary"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="LLMs-full.txt — Complete AI Context"
        />
        <JsonLd locale={locale} />
        <Analytics />
      </head>
      <body className="bg-background antialiased overflow-x-hidden min-h-[100dvh]">
        <BackgroundPattern />
        <NextTopLoader
          color="#a1a1aa"
          initialPosition={0.3}
          crawlSpeed={200}
          height={4}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider initialLocale={locale}>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100] focus:px-3.5 focus:py-2 focus:rounded-full focus:bg-foreground focus:text-background focus:text-xs focus:font-medium focus:shadow-lg focus:outline-hidden"
            >
              {locale === 'en' ? 'Skip to content' : 'Pular para o conteúdo'}
            </a>
            <div className="min-h-[100dvh] flex flex-col justify-between">
              <Navbar />
              <div className="flex-1 flex flex-col">{children}</div>
              <Footer />
            </div>
            <EasterEggs />
            <ToasterProvider />
            <ScrollToTopButton />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
