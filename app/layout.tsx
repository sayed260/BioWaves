import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Roboto } from 'next/font/google';
import DashboardLayout from '@/shared/components/layout/DashboardLayout';
import ThemeRegistry from '@/shared/theme/ThemeRegistry';
import './globals.css';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BioWave Portal',
  description: 'BioWave identity and access management portal',
};

export default async function RootLayout({ children }: React.PropsWithChildren) {
  const themeMode = (await cookies()).get('biowave-color-mode')?.value;
  const initialMode = themeMode === 'dark' ? 'dark' : 'light';

  return (
    <html lang="en" className={roboto.className}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
        />
      </head>
      <body>
        <ThemeRegistry initialMode={initialMode}>
          <DashboardLayout>{children}</DashboardLayout>
        </ThemeRegistry>
      </body>
    </html>
  );
}
