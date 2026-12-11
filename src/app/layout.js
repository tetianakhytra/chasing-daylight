import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], weight: ['400','500', '600', '700', '800'] });

export const metadata = {
  title: 'Chasing Daylight – Easymove',
  description: 'A team campaign in the Easymove app where employees take short outdoor breaks',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}