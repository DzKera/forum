import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PublicUser } from '../auth/entities/auth.entity.js';
import { Post } from '../post/entities/post.entity.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { Comment } from './entities/comment.entity.js';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private readonly commentRepository: Repository<Comment>,

    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

  async create(dto: CreateCommentDto, postId: string, user: PublicUser) {
    const post = await this.postRepository.findOne({ where: { id: postId } });

    if (!post) throw new NotFoundException('Post not found');

    const comment = this.commentRepository.create({
      text: dto.text,
      authorId: user.id,
      postId,
    });

    return await this.commentRepository.save(comment);
  }

  async findAll(postId: string) {
    const post = await this.postRepository.findOne({ where: { id: postId } });

    if (!post) throw new NotFoundException('Post not found');

    return await this.commentRepository.find({
      where: { postId },
      order: { createdAt: 'DESC' },
      relations: {
        author: true,
      },
      select: {
        author: {
          id: true,
          username: true,
        },
      },
    });
  }

  async remove(commentId: string, user: PublicUser) {
    const comment = await this.commentRepository.findOne({
      where: { id: commentId },
    });

    if (!comment) throw new NotFoundException('Comment not found');

    if (comment.authorId !== user.id)
      throw new ForbiddenException('You can only delete your own comments');

    await this.commentRepository.delete({ id: commentId });
  }
}
