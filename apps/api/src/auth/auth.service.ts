import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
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

    private readonly jwt: JwtService,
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

  async login(dto: CredentialsDto) {
    const user = await this.userRepository.findOne({
      where: { username: dto.username },
      select: {
        id: true,
        username: true,
        passwordHash: true,
      },
    });

    if (!user) throw new UnauthorizedException('Invalid username or password');

    const verify = await argon2.verify(user.passwordHash, dto.password);

    if (!verify)
      throw new UnauthorizedException('Invalid username or password');

    return {
      user: publicUser(user),
      accessToken: await this.jwt.signAsync({ sub: user.id }),
    };
  }

  async verifyAccess(token: string) {
    let payload: { sub?: unknown };

    try {
      payload = await this.jwt.verifyAsync(token, {
        algorithms: ['HS256'],
        issuer: 'api',
        audience: 'web',
      });
    } catch {
      throw new UnauthorizedException('Sign in to account');
    }

    if (typeof payload.sub !== 'string')
      throw new UnauthorizedException('Sign in to account');

    const user = await this.userRepository.findOne({
      where: { id: payload.sub },
    });

    if (!user) throw new UnauthorizedException('Sign in to account');

    return publicUser(user);
  }
}
