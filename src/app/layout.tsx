import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import LoadingScreen from '@/components/LoadingScreen';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { portfolioData } from '@/config/portfolio';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: `${portfolioData.name} ${portfolioData.lastName} — ${portfolioData.title}`,
  description: portfolioData.bio,
  keywords: [
    'Portfolio',
    'Full-Stack Developer',
    'UI Engineer',
    'Next.js',
    'React',
    'Three.js',
    'TypeScript',
  ],
  authors: [{ name: `${portfolioData.name} ${portfolioData.lastName}` }],
  creator: `${portfolioData.name} ${portfolioData.lastName}`,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sumitkumarmodi.dev',
    title: `${portfolioData.name} ${portfolioData.lastName} — Portfolio`,
    description: portfolioData.bio,
    siteName: `${portfolioData.name} ${portfolioData.lastName} Portfolio`,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${portfolioData.name} ${portfolioData.lastName} Portfolio`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${portfolioData.name} ${portfolioData.lastName} — Portfolio`,
    description: portfolioData.bio,
    images: ['/og-image.png'],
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
  // JSON-LD structured data Person Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: `${portfolioData.name} ${portfolioData.lastName}`,
    jobTitle: portfolioData.title,
    url: 'https://sumitkumarmodi.dev',
    sameAs: [
      portfolioData.socials.github,
      portfolioData.socials.linkedin,
      portfolioData.socials.twitter,
    ],
    description: portfolioData.bio,
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-full bg-primary-dark text-white flex flex-col">
        <LoadingScreen />
        <CustomCursor />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
