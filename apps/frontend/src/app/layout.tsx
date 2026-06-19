import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import { RouteGuard } from '@/components/auth/RouteGuard';
import { Navbar } from '@/components/layout/Navbar';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'AP Tourism Enterprise',
  description: 'Explore Andhra Pradesh Like Never Before',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} font-sans`}>
      <body className="antialiased min-h-screen bg-background text-foreground">
        <Navbar />
        <RouteGuard>
          {children}
        </RouteGuard>
      </body>
    </html>
  );
}
