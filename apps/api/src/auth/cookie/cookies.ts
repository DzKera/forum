import { Response } from 'express';

export const ACCESS_COOKIE = 'accessToken';

export const setAccessCookie = (response: Response, token: string) => {
  response.cookie(ACCESS_COOKIE, token, {
    path: '/',
    maxAge: 15 * 60 * 1000,
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === 'true',
    sameSite: 'lax',
  });
};
