'use client';

import { useAuthStore } from '@/src/store/auth.store';
import type { CreateCommentDto } from '@/src/types/comment';
import { Alert, Button, Card, Flex, Form, Input, Typography } from 'antd';

const { Text } = Typography;

type Props = {
  submit: (values: CreateCommentDto) => Promise<boolean>;
  loading: boolean;
  error: string | null;
};

function CommentForm({ submit, loading, error }: Props) {
  const user = useAuthStore((store) => store.user);

  const [form] = Form.useForm<CreateCommentDto>();

  const onFinish = async (values: CreateCommentDto) => {
    const success = await submit(values);

    if (success) {
      form.resetFields();
    }
  };

  return (
    <>
      {error && <Alert title={error} type="error" />}
      <Card variant="borderless" size="small">
        <Flex vertical gap={8} style={{ flex: 1, minWidth: 0 }}>
          <Text strong>{user?.username}</Text>

          <Form form={form} onFinish={onFinish}>
            <Form.Item<CreateCommentDto>
              name="text"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: 'Введите текст комментария',
                },
              ]}
              style={{ marginBottom: 12 }}
            >
              <Input.TextArea
                placeholder="Напишите комментарий"
                autoSize={{ minRows: 3, maxRows: 6 }}
              />
            </Form.Item>

            <Flex justify="flex-end">
              <Button type="primary" htmlType="submit" loading={loading}>
                Отправить
              </Button>
            </Flex>
          </Form>
        </Flex>
      </Card>
    </>
  );
}

export default CommentForm;
