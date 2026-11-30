import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { CredentialsDto } from './dto/create-auth.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  create(@Body() dto: CredentialsDto) {
    return this.authService.create(dto);
  }
}
