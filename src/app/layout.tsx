import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import './globals.css';
import SiteShell from '@/components/layout/site-shell';
import { LocaleProvider } from '@/components/i18n/locale-provider';
import { siteConfig, getSiteText } from '@/config/site';
import { getLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const text = getSiteText(locale);
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.name} – ${text.titleSuffix}`,
      template: `%s | ${siteConfig.name}`,
    },
    description: text.description,
    alternates: { languages: { de: '/de', en: '/en' } },
    openGraph: {
      type: 'website',
      locale: locale === 'en' ? 'en_US' : 'de_DE',
      url: siteConfig.url,
      siteName: siteConfig.name,
      title: siteConfig.name,
      description: text.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#0C1018',
  colorScheme: 'dark',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <body className="font-body antialiased">
        <LocaleProvider initialLocale={locale}>
          <SiteShell>{children}</SiteShell>
        </LocaleProvider>
      </body>
    </html>
  );
}
