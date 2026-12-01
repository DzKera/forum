'use client';

import { useAuthStore } from '@/src/store/auth.store';
import type { TPost } from '@/src/types/post';
import { DeleteOutlined } from '@ant-design/icons';
import { Button, Card, Divider, Flex, Image, Typography } from 'antd';

const { Title, Text, Paragraph } = Typography;

type Props = {
  post: TPost;
  onDelete: () => void;
  deleting?: boolean;
};

function PostDetails({ post, onDelete, deleting }: Props) {
  const user = useAuthStore((store) => store.user);

  const image = post.image ? `${process.env.NEXT_PUBLIC_UPLOADS_URL}${post.image}` : null;

  const date = new Date(post.createdAt).toLocaleString('ru-RU');

  const isAuthor = user?.id === post.author.id;

  return (
    <Card variant="borderless" style={{ width: '100%' }}>
      <Flex justify="space-between" align="flex-start" gap={16}>
        <Flex vertical gap={4}>
          <Title level={3} style={{ margin: 0 }}>
            {post.title}
          </Title>

          <Text type="secondary">
            {post.author.username} · {date}
          </Text>
        </Flex>

        {isAuthor && (
          <Button danger icon={<DeleteOutlined />} loading={deleting} onClick={onDelete}>
            Удалить пост
          </Button>
        )}
      </Flex>

      <Divider />

      <Flex vertical gap={16}>
        {post.description && (
          <Text
            style={{
              margin: 0,
              fontSize: 16,
            }}
          >
            {post.description}
          </Text>
        )}

        {image && (
          <Image
            src={image}
            alt={post.title}
            style={{
              maxHeight: 450,
              width: '100%',
              objectFit: 'contain',
              borderRadius: 8,
            }}
          />
        )}
      </Flex>
    </Card>
  );
}

export default PostDetails;
