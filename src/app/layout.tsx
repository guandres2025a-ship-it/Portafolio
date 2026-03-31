import type { Metadata } from 'next';
import { Playfair_Display, Roboto } from 'next/font/google';
import ClientLayout from './ClientLayout';
import './globals.css';

const playfairDisplay = Playfair_Display({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

const roboto = Roboto({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gustavo Barraza - Desarrollador Frontend | React & Next.js',
  description:
    'Desarrollador Frontend especializado en React, Next.js y TypeScript. Creo experiencias web de lujo con animaciones avanzadas y diseño responsivo.',
  keywords: ['React', 'Next.js', 'TypeScript', 'Frontend Developer', 'Web Design', 'Portafolio', 'Gustavo Barraza'],
  authors: [{ name: 'Gustavo Barraza' }],
  metadataBase: new URL('https://gustavo-barraza.vercel.app'),
  openGraph: {
    type: 'website',
    url: 'https://gustavo-barraza.vercel.app',
    title: 'Gustavo Barraza - Desarrollador Frontend',
    description: 'Desarrollador Frontend especializado en React, Next.js y TypeScript',
    siteName: 'Gustavo Barraza - Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gustavo Barraza - Desarrollador Frontend',
    description: 'Especializado en React, Next.js y TypeScript',
  },
  icons: {
    icon: '/favicon.ico',
  },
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
    <html lang="es" className={`${playfairDisplay.variable} ${roboto.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
