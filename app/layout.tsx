import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';

const vazirmatn = localFont({
  src: './fonts/Vazirmatn[wght].woff2',
  variable: '--font-vazirmatn',
  weight: '100 900',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'املاک نور',
  description: 'املاک نور، سامانه‌ای جامع برای خرید، فروش، رهن و اجاره املاک',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='fa'
      dir='rtl'
      data-scroll-behavior='smooth'
      className={`${vazirmatn.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col' suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
