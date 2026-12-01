import { AntdRegistry } from '@ant-design/nextjs-registry';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AppShell } from '../components/AppShell';
import { AuthProvider } from '../components/AuthProvider';

export const metadata: Metadata = {
  title: 'Posts',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Suspense>
          <AntdRegistry>
            <AuthProvider>
              <AppShell>{children}</AppShell>
            </AuthProvider>
          </AntdRegistry>
        </Suspense>
      </body>
    </html>
  );
}
