import { Injectable } from '@nestjs/common';
import { PublicUser } from '../auth/entities/auth.entity.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';

@Injectable()
export class CommentsService {
  create(dto: CreateCommentDto, id: string, user: PublicUser) {
    return 'This action adds a new comment';
  }

  findAll(id: string) {
    return `This action returns all comments`;
  }

  remove(id: string, user: PublicUser) {
    return `This action removes a #${id} comment`;
  }
}
