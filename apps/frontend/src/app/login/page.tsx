'use client';

import { Alert, Button, Card, Form, Input, Typography } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuthStore } from '@/src/store/auth.store';
import type { LoginData } from '@/src/types/user';

export default function LoginPage() {
  const router = useRouter();
  const loading = useAuthStore((s) => s.loading);
  const error = useAuthStore((s) => s.error);
  const login = useAuthStore((s) => s.login);
  const clearError = useAuthStore((s) => s.clearError);

  useEffect(() => {
    clearError();
    return clearError;
  }, [clearError]);

  const onFinish = async (values: LoginData) => {
    if (await login(values)) router.push('/');
  };

  return (
    <Card style={{ maxWidth: 400, margin: '0 auto' }}>
      <Typography.Title level={3}>Вход</Typography.Title>

      {error && <Alert type="error" message={error} showIcon style={{ marginBottom: 16 }} />}

      <Form<LoginData> layout="vertical" onFinish={onFinish} disabled={loading}>
        <Form.Item
          label="Имя пользователя"
          name="username"
          rules={[{ required: true, message: 'Введите имя пользователя' }]}
        >
          <Input autoComplete="username" />
        </Form.Item>

        <Form.Item
          label="Пароль"
          name="password"
          rules={[{ required: true, message: 'Введите пароль' }]}
        >
          <Input.Password autoComplete="current-password" />
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={loading} block>
          Войти
        </Button>
      </Form>

      <Typography.Paragraph style={{ marginTop: 16, marginBottom: 0 }}>
        Нет аккаунта? <Link href="/register">Зарегистрироваться</Link>
      </Typography.Paragraph>
    </Card>
  );
}
