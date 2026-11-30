import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as argon2 from 'argon2';
import { Repository } from 'typeorm';
import { mysqlError } from '../db/mysql-error.js';
import { CredentialsDto } from './dto/create-auth.dto.js';
import { publicUser, User } from './entities/auth.entity.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async register(dto: CredentialsDto) {
    const passwordHash = await argon2.hash(dto.password, {
      type: argon2.argon2id,
    });

    const user = this.userRepository.create({
      username: dto.username,
      passwordHash,
    });

    try {
      await this.userRepository.save(user);
    } catch (error) {
      if (mysqlError(error) === 'ER_DUP_ENTRY')
        throw new ConflictException({
          message: 'Username is taken',
          fields: { username: { username: ['Choose another name'] } },
        });

      throw error;
    }

    return publicUser(user);
  }

  async login(user: CredentialsDto) {}
}
