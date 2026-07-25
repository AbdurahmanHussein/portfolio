import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from './components/ThemeProvider';
import './globals.css';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://abdurahman.dev'),
  title: 'Abdurahman H Beriso — AI-Powered Full-Stack Developer & Air Quality Research Trainee',
  description:
    'Portfolio of Abdurahman H Beriso — AI-Powered Full-Stack Developer creating tech for humanity, Air Quality Research Trainee, NASA Space Apps Galactic Problem Solver, and Yale Young African Scholar.',
  keywords: [
    'Abdurahman H Beriso',
    'AI Fullstack Developer',
    'Air Quality Research Trainee',
    'NASA Space Apps Winner',
    'Yale Young African Scholars',
    'Computer Science & AI',
    'Software Engineer Ethiopia',
  ],
  openGraph: {
    title: 'Abdurahman H Beriso — AI-Powered Full-Stack Developer',
    description:
      'AI-Powered Full-Stack Developer creating tech for humanity & Air Quality Research Trainee. NASA Space Apps Winner & YYAS Scholar.',
    type: 'website',
    images: ['/portrait.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
