'use client';

import { Flex, Skeleton, Typography } from 'antd';
import Link from 'next/link';
import { useAuthStore } from '../store/auth.store';

export function Navigation() {
  const user = useAuthStore((s) => s.user);
  const initialized = useAuthStore((s) => s.initialized);

  return (
    <Flex justify="space-between" align="center" style={{ height: '100%' }}>
      <Link href="/" style={{ color: '#fff', fontWeight: 600 }}>
        Posts
      </Link>

      {!initialized ? (
        <Skeleton.Button active size="small" /> 
      ) : user ? (
        <Flex gap={24} align="center">
          <Typography.Text style={{ color: '#fff' }}>{user.username}</Typography.Text>
          <Link href="/posts/create" style={{ color: '#fff' }}>
            Создать пост
          </Link>
        </Flex>
      ) : (
        <Flex gap={24}>
          <Link href="/login" style={{ color: '#fff' }}>
            Вход
          </Link>
          <Link href="/register" style={{ color: '#fff' }}>
            Регистрация
          </Link>
        </Flex>
      )}
    </Flex>
  );
}
