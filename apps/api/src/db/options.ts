import { DataSourceOptions } from 'typeorm';

export const dbOptions = (): DataSourceOptions => ({
  type: 'mysql',
  host: '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME,
  charset: 'utf8',
  timezone: 'Z',
  entities: [],
  synchronize: true,
  logging: false,
});
