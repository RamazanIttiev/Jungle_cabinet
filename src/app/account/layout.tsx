import { Container, DirectionProvider, MantineProvider, mantineHtmlProps } from '@mantine/core';
import type { Metadata } from 'next';
import { Fira_Mono, Montserrat, Unbounded, Vazirmatn } from 'next/font/google';
import { getLocale } from 'next-intl/server';
import type { PropsWithChildren } from 'react';
import { theme } from '@/config/theme';

import { I18nProvider } from '@/core/i18n/provider';

import './_assets/globals.css';
import '@mantine/core/styles.layer.css';
import '@mantine/dates/styles.layer.css';
import '@mantine/notifications/styles.layer.css';
import '@mantine/nprogress/styles.layer.css';
import { AuthProvider } from '@/components/AuthProvider/AuthProvider';
import { Header } from '@/components/Header/Header';
import { createClient } from '@/lib/supabase/server';
import { initDayjs } from '@/utils/initDayjs';

initDayjs();

const firaMono = Fira_Mono({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-fira-mono',
  display: 'swap',
});

const montserrat = Montserrat({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const vazirmatn = Vazirmatn({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  style: ['normal'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const unbounded = Unbounded({
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-unbounded',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'JungleVPN',
  description: 'JungleVPN - The Jungle Cabinet',
  icons: {
    icon: '/assets/Logo.svg',
  },
};

export default async function RootLayout({ children }: PropsWithChildren) {
  const locale = await getLocale();
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const email = claimsData?.claims?.email ?? null;

  return (
    <html
      lang={locale}
      {...mantineHtmlProps}
      data-mantine-color-scheme='dark'
      className={`${firaMono.variable} ${montserrat.variable} ${vazirmatn.variable} ${unbounded.variable}`}
    >
      <body id='root'>
        <I18nProvider>
          <DirectionProvider>
            <MantineProvider defaultColorScheme='dark' theme={theme}>
              <AuthProvider initialEmail={email}>
                <Container size={'sm'} p={24}>
                  <Header />
                  {children}
                </Container>
              </AuthProvider>
            </MantineProvider>
          </DirectionProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
