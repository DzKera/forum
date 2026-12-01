'use client';

import { api } from '@/src/lib/api';
import { getErrorMessage } from '@/src/lib/error';
import { useAuthStore } from '@/src/store/auth.store';
import { TPost } from '@/src/types/post';
import { Alert, Empty, Flex, Spin } from 'antd';
import { useEffect, useState } from 'react';
import PostCard from './postCard';

function Posts() {
  const user = useAuthStore((store) => store.user);

  const [posts, setPosts] = useState<TPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getPosts = async () => {
      setLoading(true);
      setError(null);

      try {
        const { data } = await api.get('posts');

        setPosts(data);
        console.log(data);
      } catch (error) {
        setError(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    getPosts();
  }, []);

  if (loading) return <Spin fullscreen />;
  if (error) return <Alert title={error} type="error" />;

  if (!posts.length) {
    return <Empty description="Пока нет постов" />;
  }

  return (
    <>
      {posts.length > 0 && (
        <Flex vertical gap={16} style={{ width: '100%' }}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </Flex>
      )}
    </>
  );
}

export default Posts;
