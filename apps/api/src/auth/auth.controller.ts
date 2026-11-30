import { Body, Controller, Get, HttpCode, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service.js';
import { setAccessCookie } from './cookie/cookies.js';
import { CredentialsDto } from './dto/create-auth.dto.js';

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
  me() {
    return 'user';
  }
}
