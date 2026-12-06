import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { APP_DESCRIPTION, APP_NAME } from '@convox/shared';

import { AuthProvider } from '@/features/auth/auth-provider';

import './globals.css';

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} — A calmer place to work together`,
    template: `%s · ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  keywords: ['team conversations', 'community', 'workspace', 'people', 'ideas'],
  authors: [{ name: 'Nesar Ahmed' }],
  openGraph: {
    title: `${APP_NAME} — A calmer place to work together`,
    description: APP_DESCRIPTION,
    type: 'website',
  },
};

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4f1e8',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
