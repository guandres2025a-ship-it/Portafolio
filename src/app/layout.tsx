import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import ClientLayout from './ClientLayout';
import './globals.css';

const playfairDisplay = Playfair_Display({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gustavo Barraza — Software Developer · Frontend · UI/UX',
  description: 'Diseño y desarrollo productos digitales combinando frontend, UI/UX y calidad de software.',
  keywords: ['Gustavo Barraza', 'Software Developer', 'Frontend', 'UI/UX', 'QA', 'React', 'Next.js'],
  authors: [{ name: 'Gustavo Barraza' }],
  metadataBase: new URL('https://portafolio-one-eta-17.vercel.app'),
  openGraph: {
    type: 'website',
    url: 'https://portafolio-one-eta-17.vercel.app',
    title: 'Gustavo Barraza — Software Developer · Frontend · UI/UX',
    description: 'Diseño + Desarrollo + Calidad de productos digitales.',
    siteName: 'Gustavo Barraza',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gustavo Barraza — Software Developer · Frontend · UI/UX',
    description: 'Diseño + Desarrollo + Calidad de productos digitales.',
  },
  icons: { icon: '/favicon.svg' },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfairDisplay.variable} ${dmSans.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0B1220" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const saved=localStorage.getItem('theme');const theme=saved||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme}catch{}`,
          }}
        />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
