import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import MobileActions from '../components/layout/MobileActions';
import { business } from '../data/business';
import '../styles/global.css';

export const metadata: Metadata = {
  metadataBase: new URL(business.site),
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = { themeColor: '#082657' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileActions />
      </body>
    </html>
  );
}
