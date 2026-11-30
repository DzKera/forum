import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dbOptions } from './db/options.js';
import { AuthModule } from './auth/auth.module.js';
import { PostsModule } from './post/post.module.js';
import { CommentsModule } from './comments/comments.module.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import path from 'node:path';


export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: path.resolve(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
    }),
    TypeOrmModule.forRootAsync({
      useFactory: () => dbOptions(),
    }),
    AuthModule,
    PostsModule,
    CommentsModule,
  ],
})
export class AppModule {}
