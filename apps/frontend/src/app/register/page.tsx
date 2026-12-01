'use client';

import { Alert, Button, Card, Form, Input, Typography } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuthStore } from '@/src/store/auth.store';
import type { RegisterData } from '@/src/types/user';

export default function RegisterPage() {
  const router = useRouter();
  const loading = useAuthStore((s) => s.loading);
  const error = useAuthStore((s) => s.error);
  const register = useAuthStore((s) => s.register);
  const clearError = useAuthStore((s) => s.clearError);

  useEffect(() => {
    clearError();
    return clearError;
  }, [clearError]);

  const onFinish = async (values: RegisterData) => {
    if (await register(values)) router.push('/');
  };

  return (
    <Card style={{ maxWidth: 400, margin: '0 auto' }}>
      <Typography.Title level={3}>Регистрация</Typography.Title>

      {error && <Alert type="error" message={error} showIcon style={{ marginBottom: 16 }} />}

      <Form<RegisterData> layout="vertical" onFinish={onFinish} disabled={loading}>
        <Form.Item
          label="Имя пользователя"
          name="username"
          rules={[
            { required: true, message: 'Введите имя пользователя' },
            {
              pattern: /^[A-Za-z0-9_]{3,40}$/,
              message: 'От 3 до 40 символов: латиница, цифры и _',
            },
          ]}
        >
          <Input autoComplete="username" />
        </Form.Item>

        <Form.Item
          label="Пароль"
          name="password"
          rules={[
            { required: true, message: 'Введите пароль' },
            { min: 6, message: 'Минимум 6 символов' },
          ]}
        >
          <Input.Password autoComplete="new-password" />
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={loading} block>
          Зарегистрироваться
        </Button>
      </Form>

      <Typography.Paragraph style={{ marginTop: 16, marginBottom: 0 }}>
        Уже есть аккаунт? <Link href="/login">Войти</Link>
      </Typography.Paragraph>
    </Card>
  );
}
