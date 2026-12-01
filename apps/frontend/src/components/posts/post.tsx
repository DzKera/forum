'use client';

import { api } from '@/src/lib/api';
import { getErrorMessage } from '@/src/lib/error';
import { TPost } from '@/src/types/post';
import { Alert, Spin } from 'antd';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import PostDetails from './postDetails';

function Post() {
  const { id } = useParams<{ id: string }>();

  const [post, setPost] = useState<TPost | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [deleting, setDeleting] = useState(false);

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

  const onDelete = () => {};

  if (loading) return <Spin fullscreen />;
  if (error) return <Alert title={error} type="error" />;
  if (!post) return null;

  return <PostDetails post={post} onDelete={onDelete} deleting={deleting} />;
}

export default Post;
