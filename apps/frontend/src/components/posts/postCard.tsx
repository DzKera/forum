import { TPost } from '@/src/types/post';
import { FileTextOutlined } from '@ant-design/icons';
import { Card, Flex, Image, Space } from 'antd';
import Text from 'antd/es/typography/Text';
import Title from 'antd/es/typography/Title';
import Link from 'next/link';

function PostCard({ post }: { post: TPost }) {
  const image = post.image ? `${process.env.NEXT_PUBLIC_UPLOADS_URL}/${post.image}` : null;

  const date = new Date(post.createdAt).toLocaleString('ru-RU');

  return (
    <Link href={`posts/${post.id}`}>
      <Card hoverable variant="borderless" style={{ width: '100%' }}>
        <Space>
          {image && (
            <Image
              draggable={false}
              alt="example"
              src={image}
              style={{ width: 100, height: 100, marginRight: 20, objectFit: 'cover' }}
            />
          )}
          {!image && (
            <Flex
              align="center"
              justify="center"
              style={{ width: 100, height: 100, marginRight: 30 }}
            >
              <FileTextOutlined style={{ color: 'gray', fontSize: 50 }} />
            </Flex>
          )}
          <Space vertical>
            <Title level={5}>{post.title}</Title>
            <Text type="secondary">{post.author.username}</Text>
            <Text type="secondary">{date}</Text>
          </Space>
        </Space>
      </Card>
    </Link>
  );
}

export default PostCard;
