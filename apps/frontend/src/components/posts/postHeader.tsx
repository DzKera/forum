'use client';

import { useAuthStore } from '@/src/store/auth.store';
import { PlusOutlined } from '@ant-design/icons';
import { Button, Flex } from 'antd';
import Title from 'antd/es/typography/Title';
import Link from 'next/link';

function PostHeader() {
  const user = useAuthStore((store) => store.user);

  const path = user ? 'posts/new' : 'login';

  return (
    <Flex justify="space-between" align="center" style={{ width: '100%' }}>
      <Title level={3}>Обсуждения</Title>

      <Link href={path}>
        <Button type="primary" icon={<PlusOutlined />}>
          Создать пост
        </Button>
      </Link>
    </Flex>
  );
}

export default PostHeader;
