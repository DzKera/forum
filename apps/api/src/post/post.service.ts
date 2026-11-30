import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { PublicUser } from '../auth/entities/auth.entity.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { toPostResponse } from './dto/post-response.dto.js';
import { Post } from './entities/post.entity.js';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

  async findAll() {
    const posts = await this.postRepository.find({
      relations: { author: true },
      order: { createdAt: 'DESC' },
    });

    return posts.map(toPostResponse);
  }

  async findOne(id: string) {
    const post = await this.postRepository.findOne({
      where: { id },
      relations: { author: true },
    });

    if (!post) throw new NotFoundException('Пост не найден')

    return toPostResponse(post);
  }

  async create(dto: CreatePostDto, user: PublicUser) {
    const post = await this.postRepository.save(
      this.postRepository.create({
        title: dto.title,
        description: dto.description ?? null,
        authorId: user.id,
      }),
    );

    return this.findOne(post.id);
  }

  async remove(id: string, user: PublicUser) {
    const post = await this.postRepository.findOne({
      where: { id },
      select: { id: true, authorId: true },
    });

    if (!post) throw new NotFoundException('Пост не найден');

    if (post.authorId !== user.id)
      throw new ForbiddenException('Вы можете удалить только свой пост');

    await this.postRepository.delete({ id, authorId: user.id });
  }
}
