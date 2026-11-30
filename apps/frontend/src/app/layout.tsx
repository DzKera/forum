import { AntdRegistry } from '@ant-design/nextjs-registry';
import type { Metadata } from 'next';
import { AppShell } from '../components/AppShell';
import { AuthProvider } from '../components/AuthProvider';

export const metadata: Metadata = {
  title: 'Posts',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <AntdRegistry>
          <AuthProvider>
            <AppShell>{children}</AppShell>
          </AuthProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
