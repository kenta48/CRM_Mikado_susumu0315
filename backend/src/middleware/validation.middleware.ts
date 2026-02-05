import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { ValidationError } from '../utils/errors';

/**
 * バリデーション結果をチェックするミドルウェア
 */
export function validateRequest(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const errorDetails = errors.array().map(err => ({
      field: 'param' in err ? err.param : 'unknown',
      message: err.msg,
    }));

    throw new ValidationError('バリデーションエラー', errorDetails);
  }

  next();
}
