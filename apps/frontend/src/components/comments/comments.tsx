'use client';

import { api } from '@/src/lib/api';
import { getErrorMessage } from '@/src/lib/error';
import { useAuthStore } from '@/src/store/auth.store';
import { CreateCommentDto, TComment } from '@/src/types/comment';
import { Alert, Empty, Flex, Spin } from 'antd';
import Text from 'antd/es/typography/Text';
import Title from 'antd/es/typography/Title';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import CommentForm from './commentForm';
import CommentItem from './commentItem';

function Comments({ postId }: { postId: string }) {
  const [comments, setComments] = useState<TComment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const user = useAuthStore((store) => store.user);

  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const submit = async (values: CreateCommentDto) => {
    setCreating(true);
    setCreateError(null);

    try {
      await api.post(`posts/${postId}/comments`, values);

      await getComments();
      return true;
    } catch (error) {
      setCreateError(getErrorMessage(error));
      return false;
    } finally {
      setCreating(false);
    }
  };

  const getComments = async () => {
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

  useEffect(() => {
    getComments();
  }, [postId]);

  const onDelete = async (id: string) => {
    setDeleting(true);
    setDeleteError(null);

    try {
      await api.delete(`comments/${id}`);

      await getComments();
    } catch (error) {
      setDeleteError(getErrorMessage(error));
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Spin />;
  if (error) return <Alert title={error} type="error" />;

  return (
    <Flex vertical gap={12} style={{ width: '100%' }}>
      <Title level={4}>Комментарии</Title>
      {!comments.length && <Empty description="Пока нет комментариев" />}

      {deleteError && <Alert title={deleteError} type="error" showIcon />}

      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} onDelete={onDelete} deleting={deleting} />
      ))}

      {user && <CommentForm submit={submit} loading={creating} error={createError} />}
      {!user && (
        <Text>
          Для того, чтобы оставить комментарий <Link href="/login">Войдите в аккаунт</Link>
        </Text>
      )}
    </Flex>
  );
}

export default Comments;
