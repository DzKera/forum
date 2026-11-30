import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service.js';
import { ACCESS_COOKIE } from './cookie/cookies.js';
import { PublicUser } from './entities/auth.entity.js';

export type AuthRequest = Request & { user: PublicUser };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest<AuthRequest>();

    const cookie: Record<string, unknown> = req.cookies;

    const token = cookie[ACCESS_COOKIE];

    if (typeof token !== 'string')
      throw new UnauthorizedException('Sign in your account');

    const user = await this.auth.verifyAccess(token);

    req.user = user;

    return true;
  }
}
