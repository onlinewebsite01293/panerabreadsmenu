import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import BackToTop from '@/components/BackToTop';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://panerabreads-menus.com';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Panera Bread Menu' },
  description: 'Browse the Panera Bread menu guide.',
  openGraph: { type: 'website', url: '/', siteName: 'Panera Bread Menu', title: 'Panera Bread Menu', description: 'Browse the Panera Bread menu guide.' },
  twitter: { card: 'summary', title: 'Panera Bread Menu', description: 'Browse the Panera Bread menu guide.', images: ['/icon.svg'] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="flex min-h-screen flex-col bg-[#fbf8f2] text-stone-900 antialiased"><JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Panera Bread Menu', url: siteUrl }} /><Header /><div className="flex-1">{children}</div><Footer /><BackToTop /></body></html>;
}
