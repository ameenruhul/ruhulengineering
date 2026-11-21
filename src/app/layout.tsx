import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/Editorial';
import './globals.css';
const display = localFont({ src: '../../public/fonts/barlow-condensed-800.ttf', variable: '--font-display', weight: '800', display: 'swap' });
const sans = localFont({ src: [{ path: '../../public/fonts/inter-400.ttf', weight: '400' }, { path: '../../public/fonts/inter-600.ttf', weight: '600' }], variable: '--font-sans', display: 'swap' });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ruhulengineering.com'),
  title: { default: 'Ruhul Engineering — Dream big. Build here.', template: '%s | Ruhul Engineering' },
  description: 'An independent engineering studio rooted in Rajshahi, Bangladesh. Real stories of hardware, electronics, automation and the people who build them.',
  openGraph: { title: 'Ruhul Engineering — Dream big. Build here.', description: 'Global in Vision, Local at Heart. Engineering stories from Rajshahi, Bangladesh.', type: 'website', images: [{ url: '/images/stories/bikes-v1-hero.webp', width: 2000, height: 1500, alt: 'Ruhul Bikes V1 workshop ride test' }] },
  twitter: { card: 'summary_large_image' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`${display.variable} ${sans.variable}`}><body><SiteHeader /><main id="main">{children}</main><SiteFooter /></body></html>; }
