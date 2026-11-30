import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { AuthGuard } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { setAccessCookie } from './cookie/cookies.js';
import { CurrentUser } from './decorators/current-user.js';
import { CredentialsDto } from './dto/create-auth.dto.js';
import type { PublicUser } from './entities/auth.entity.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: CredentialsDto) {
    return await this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(200)
  async login(
    @Body() dto: CredentialsDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const userData = await this.authService.login(dto);

    setAccessCookie(response, userData.accessToken);

    return userData.user;
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@CurrentUser() user: PublicUser) {
    return user;
  }
}
