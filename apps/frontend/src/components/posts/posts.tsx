'use client';

import { api } from '@/src/lib/api';
import { getErrorMessage } from '@/src/lib/error';
import { useAuthStore } from '@/src/store/auth.store';
import { TPost } from '@/src/types/post';
import { useEffect, useState } from 'react';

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
      }
    };

    getPosts();
  }, []);

  return <></>;
}

export default Posts;
