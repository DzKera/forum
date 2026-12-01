import Post from '@/src/components/posts/post';
import { Flex } from 'antd';

export default function PostPage() {
  return (
    <Flex vertical align="center" gap={20}>
      <Post />
    </Flex>
  );
}
