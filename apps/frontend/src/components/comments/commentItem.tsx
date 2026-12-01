'use client';

import { useAuthStore } from '@/src/store/auth.store';
import type { TComment } from '@/src/types/comment';
import { DeleteOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar, Button, Card, Flex, Typography } from 'antd';

const { Text } = Typography;

type Props = {
  comment: TComment;
  onDelete: (id: string) => void;
  deleting?: boolean;
};

function CommentItem({ comment, onDelete, deleting }: Props) {
  const user = useAuthStore((store) => store.user);

  const isAuthor = user?.id === comment.author.id;

  const date = new Date(comment.createdAt).toLocaleString('ru-RU');

  return (
    <Card variant="borderless" size="small">
      <Flex align="flex-start" gap={12}>
        <Avatar size={40} icon={<UserOutlined />} />

        <Flex vertical gap={8} style={{ flex: 1, minWidth: 0 }}>
          <Flex justify="space-between" align="center" gap={12}>
            <Flex align="center" gap={12} wrap>
              <Text strong>{comment.author.username}</Text>

              <Text type="secondary" style={{ fontSize: 12 }}>
                {date}
              </Text>
            </Flex>

            {isAuthor && (
              <Button
                danger
                type="text"
                size="small"
                icon={<DeleteOutlined />}
                loading={deleting}
                onClick={() => onDelete(comment.id)}
              />
            )}
          </Flex>

          <Text>{comment.text}</Text>
        </Flex>
      </Flex>
    </Card>
  );
}

export default CommentItem;
