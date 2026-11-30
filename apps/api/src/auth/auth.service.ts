import { Injectable } from '@nestjs/common';
import { CredentialsDto } from './dto/create-auth.dto.js';

@Injectable()
export class AuthService {
  create(credentials: CredentialsDto) {
    return 'This action adds a new auth';
  }
}
