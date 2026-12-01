'use client';

import { api } from '@/src/lib/api';
import { getErrorMessage } from '@/src/lib/error';
import { TPost } from '@/src/types/post';
import { Alert, Flex, Spin } from 'antd';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Comments from '../comments/comments';
import PostDetails from './postDetails';

function Post() {
  const { id } = useParams<{ id: string }>();

  const router = useRouter();

  const [post, setPost] = useState<TPost | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    const getPosts = async () => {
      setLoading(true);
      setError(null);

      try {
        const { data } = await api.get(`posts/${id}`);

        setPost(data);

        console.log(data);
      } catch (error) {
        setError(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    getPosts();
  }, [id]);

  const onDelete = async () => {
    setDeleting(true);
    setDeleteError(null);

    try {
      await api.delete(`posts/${id}`);

      router.push('/');
    } catch (error) {
      setDeleteError(getErrorMessage(error));
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Spin fullscreen />;
  if (error) return <Alert title={error} type="error" />;
  if (!post) return null;

  return (
    <Flex vertical gap={24} style={{ width: '100%' }}>
      {deleteError && <Alert title={deleteError} type="error" showIcon />}

      <PostDetails post={post} onDelete={onDelete} deleting={deleting} />

      <Comments postId={id} />
    </Flex>
  );
}

export default Post;
