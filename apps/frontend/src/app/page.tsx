import { Flex } from 'antd';
import PostHeader from '../components/posts/postHeader';
import Posts from '../components/posts/posts';

export default function Home() {
  return (
    <Flex vertical align="center" gap={20}>
      <PostHeader />
      <Posts />
    </Flex>
  );
}
