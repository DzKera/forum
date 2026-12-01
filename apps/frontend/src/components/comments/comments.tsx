'use client';

import { api } from '@/src/lib/api';
import { getErrorMessage } from '@/src/lib/error';
import { TComment } from '@/src/types/comment';
import { Alert, Empty, Flex, Spin } from 'antd';
import Title from 'antd/es/typography/Title';
import { useEffect, useState } from 'react';

function Comments({ postId }: { postId: string }) {
  const [comments, setComments] = useState<TComment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getPosts = async () => {
      setLoading(true);
      setError(null);

      try {
        const { data } = await api.get(`posts/${postId}/comments`);

        setComments(data);

        console.log(data);
      } catch (error) {
        setError(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    getPosts();
  }, [postId]);

  if (loading) return <Spin />;
  if (error) return <Alert title={error} type="error" />;

  return (
    <Flex vertical gap={12} style={{ width: '100%' }}>
      <Title level={4}>Комментарии</Title>
      {!comments.length && <Empty description="Пока нет комментариев" />}

      {comments.map((comment) => (
        <></>
      ))}
    </Flex>
  );
}

export default Comments;
