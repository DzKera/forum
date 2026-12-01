import { Flex } from 'antd';
import Posts from '../components/posts/posts';

export default function Home() {
  return (
    <Flex vertical align="center" gap={20}>
      <Posts />
    </Flex>
  );
}
