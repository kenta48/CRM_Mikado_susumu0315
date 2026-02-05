import { Request, Response, NextFunction } from 'express';
import { AppError, ValidationError } from '../utils/errors';
import { logger } from '../utils/logger';
import { config } from '../config/constants';

/**
 * エラーハンドリングミドルウェア
 */
export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  // AppError の場合
  if (err instanceof AppError) {
    // ValidationError の場合は詳細を返す
    if (err instanceof ValidationError) {
      return res.status(err.statusCode).json({
        success: false,
        error: err.message,
        errors: err.errors,
      });
    }

    // その他の AppError
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
  }

  // 予期しないエラー
  logger.error('Unexpected error:', err);

  // 開発環境ではスタックトレースを返す
  if (config.NODE_ENV === 'development') {
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: err.message,
      stack: err.stack,
    });
  }

  // 本番環境では詳細を隠す
  return res.status(500).json({
    success: false,
    error: 'Internal server error',
  });
}

/**
 * 404 Not Found ハンドラー
 */
export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    error: 'Not found',
    message: `Route ${req.method} ${req.url} not found`,
  });
}
