import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Xandeum pNode Analytics',
  description: 'Real-time analytics dashboard for Xandeum pNode operators and stakers. Monitor network health, calculate STOINC earnings, and analyze ROI.',
  keywords: ['Xandeum', 'pNode', 'Solana', 'Storage', 'Analytics', 'STOINC', 'Crypto'],
  authors: [{ name: 'Xandeum Analytics' }],
  openGraph: {
    title: 'Xandeum pNode Analytics',
    description: 'Real-time analytics dashboard for Xandeum pNode operators',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-[#0A0A0F]">
        <Providers>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
