import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { CredentialsDto } from './dto/create-auth.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: CredentialsDto) {
    return await this.authService.register(dto);
  }

  @Post('login')
  async login(@Body() dto: CredentialsDto) {
    return await this.authService.login(dto);
  }

  @Get('me')
  me() {
    return 'user';
  }
}
