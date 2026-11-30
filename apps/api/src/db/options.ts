import 'dotenv/config';
import { DataSourceOptions } from 'typeorm';
import { User } from '../auth/entities/auth.entity.js';
import { Comment } from '../comments/entities/comment.entity.js';
import { Post } from '../post/entities/post.entity.js';

export const dbOptions = (): DataSourceOptions => ({
  type: 'mysql',
  host: '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME,
  charset: 'utf8',
  timezone: 'Z',
  entities: [User, Post, Comment],
  synchronize: true,
  logging: false,
});
