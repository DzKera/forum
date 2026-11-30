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
  create(
    @Body() dto: CreateCommentDto,
    @Param('id', ParseUUIDPipe) postId: string,
    @CurrentUser() user: PublicUser,
  ) {
    return this.commentsService.create(dto, postId, user);
  }

  @Get('posts/:id/comments')
  findAll(@Param('id', ParseUUIDPipe) id: string) {
    return this.commentsService.findAll(id);
  }

  @Delete('comments/:id')
  @UseGuards(AuthGuard)
  @HttpCode(204)
  remove(
    @Param('id', ParseUUIDPipe) commentId: string,
    @CurrentUser() user: PublicUser,
  ) {
    return this.commentsService.remove(commentId, user);
  }
}
