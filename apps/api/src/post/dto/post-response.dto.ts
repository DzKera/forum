import { publicUser } from '../../auth/entities/auth.entity.js';
import type { PublicUser } from '../../auth/entities/auth.entity.js';
import type { Post } from '../entities/post.entity.js';

export interface PostResponse {
  id: string;
  title: string;
  description: string | null;
  image: string | null;
  createdAt: Date;
  author: PublicUser;
}

export const toPostResponse = (post: Post): PostResponse => ({
  id: post.id,
  title: post.title,
  description: post.description,
  image: post.image,
  createdAt: post.createdAt,
  author: publicUser(post.author),
});
