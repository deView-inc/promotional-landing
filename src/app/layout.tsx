import type { Metadata } from 'next';
import './globals.css';
import { fontBrand, fontSans } from '@/shared/config/fonts';

export const metadata: Metadata = {
  title: 'Interview Developer Platform',
  description:
    'Платформа для проведения технических и пробных интервью в реальном времени.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${fontSans.variable} ${fontBrand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
