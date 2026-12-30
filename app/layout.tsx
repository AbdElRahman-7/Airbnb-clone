import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import NextTopLoader from 'nextjs-toploader';
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Airbnb UI Clone',
  description: 'A learning project: stay search interface built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <NextTopLoader color='#FE595E'/>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
