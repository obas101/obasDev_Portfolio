// @ts-expect-error: side-effect import for global CSS without type declarations
import './globals.css';
import { Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Yunusa Onivehu Obadoba - Senior Frontend Developer & Team Lead',
  description: 'Senior Frontend Developer and Team Lead with 5+ years of experience in React.js, Vue.js, TypeScript, and modern web technologies. Based in Abuja, Nigeria.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}