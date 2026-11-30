import type { NextFunction, Request, Response } from 'express';

const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS'];

export const checkOrigin = (
  res: Response,
  req: Request,
  next: NextFunction,
) => {
  const expected = process.env.WEB_ORIGIN;
  const origin = req.get('Origin');

  if (
    expected === origin ||
    origin === undefined ||
    SAFE_METHODS.includes(req.method)
  ) {
    next();
    return;
  }

  res.status(403).json({
    message: 'Недопустимый источник запроса',
    error: 'Forbidden',
    statusCode: 403,
  });
};
