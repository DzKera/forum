import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { unlink } from 'node:fs/promises';
import path from 'node:path';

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

    if (!post) {
      throw new NotFoundException('Пост не найден');
    }

    return toPostResponse(post);
  }

  private async deleteImage(image: string | null) {
    if (!image) return;

    const filename = path.basename(image);
    const imagePath = path.resolve(process.cwd(), 'uploads', filename);

    try {
      await unlink(imagePath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw error;
      }
    }
  }

  async create(
    dto: CreatePostDto,
    user: PublicUser,
    file?: Express.Multer.File,
  ) {
    const description = dto.description?.trim() || null;

    let saved = false;

    try {
      if (!description && !file) {
        throw new BadRequestException('Добавьте описание или изображение');
      }

      const post = this.postRepository.create({
        title: dto.title,
        description,
        image: file ? `/uploads/${file.filename}` : null,
        authorId: user.id,
      });

      const savedPost = await this.postRepository.save(post);
      saved = true;

      return this.findOne(savedPost.id);
    } catch (error) {
      if (file && !saved) {
        await this.deleteImage(file.filename);
      }

      throw error;
    }
  }

  async remove(id: string, user: PublicUser) {
    const post = await this.postRepository.findOne({
      where: { id },
      select: {
        id: true,
        authorId: true,
        image: true,
      },
    });

    if (!post) {
      throw new NotFoundException('Пост не найден');
    }

    if (post.authorId !== user.id) {
      throw new ForbiddenException('Вы можете удалить только свой пост');
    }

    await this.postRepository.delete({
      id,
      authorId: user.id,
    });

    await this.deleteImage(post.image);
  }
}
