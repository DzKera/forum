'use client';

import { api } from '@/src/lib/api';
import { getErrorMessage } from '@/src/lib/error';
import { CreatePostDto } from '@/src/types/post';
import { UploadOutlined } from '@ant-design/icons';
import { Alert, Button, Flex, Form, Input, Upload, type UploadFile } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const createFormData = (values: CreatePostDto): FormData => {
  const formData = new FormData();

  formData.append('title', values.title.trim());

  if (values.description?.trim()) formData.append('description', values.description.trim());

  if (values.image) {
    const fileObj = values.image.fileList[0].originFileObj;

    formData.append('image', fileObj);
  }

  return formData;
};

function PostForm() {
  const router = useRouter();

  const [form] = Form.useForm();

  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (values: CreatePostDto) => {
    if (!values.description?.trim() && !values.image) {
      setError('Заполните описание или добавьте изображение');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formdata = createFormData(values);

      await api.post('posts', formdata);

      form.resetFields();
      setFileList([]);

      router.push('/');
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {error && <Alert title={error} type="error" />}

      <Form form={form} onFinish={submit} style={{ width: '90%' }}>
        <Form.Item<CreatePostDto>
          label="Заголовок"
          name="title"
          rules={[
            { required: true, message: 'Заполните заголовок' },
            { whitespace: true, message: 'Заголовок не может состоять только из пробелов' },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item<CreatePostDto> label="Описание" name="description">
          <Input.TextArea />
        </Form.Item>

        <Form.Item<CreatePostDto> name="image">
          <Upload
            name="image"
            accept="image/png, image/jpeg, image/jpg"
            maxCount={1}
            fileList={fileList}
            onChange={({ fileList: newFileList }: any) => setFileList(newFileList)}
            beforeUpload={() => false}
          >
            <Button icon={<UploadOutlined />}>Загрузите изображение</Button>
          </Upload>
        </Form.Item>

        <Form.Item>
          <Flex justify="flex-end" gap={12}>
            <Link href="/">
              <Button>Отмена</Button>
            </Link>

            <Button type="primary" htmlType="submit" loading={loading}>
              Создать пост
            </Button>
          </Flex>
        </Form.Item>
      </Form>
    </>
  );
}

export default PostForm;
