import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.js';
import type { PublicUser } from '../auth/entities/auth.entity.js';
import { CommentsService } from './comments.service.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';

@Controller()
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post('posts/:id/comments')
  @UseGuards(AuthGuard)
  async create(
    @Body() dto: CreateCommentDto,
    @Param('id', ParseUUIDPipe) postId: string,
    @CurrentUser() user: PublicUser,
  ) {
    return await this.commentsService.create(dto, postId, user);
  }

  @Get('posts/:id/comments')
  async findAll(@Param('id', ParseUUIDPipe) id: string) {
    return await this.commentsService.findAll(id);
  }

  @Delete('comments/:id')
  @UseGuards(AuthGuard)
  @HttpCode(204)
  async remove(
    @Param('id', ParseUUIDPipe) commentId: string,
    @CurrentUser() user: PublicUser,
  ) {
    return await this.commentsService.remove(commentId, user);
  }
}
