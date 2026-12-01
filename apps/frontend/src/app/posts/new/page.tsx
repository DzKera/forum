import PostForm from '@/src/components/form/postForm';
import { Flex } from 'antd';
import Title from 'antd/es/typography/Title';

export default function Home() {
  return (
    <Flex vertical align="center" gap={20}>
      <Title level={4}>Создайте свой пост</Title>
      <PostForm />
    </Flex>
  );
}
