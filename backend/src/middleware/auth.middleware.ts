import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.util';
import { UnauthorizedError } from '../utils/errors';
import { UserRole } from '@crm/shared';

/**
 * 認証済みユーザー情報をリクエストに追加
 */
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        username: string;
        role: string;
      };
    }
  }
}

/**
 * JWT認証ミドルウェア
 */
export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    // Authorization ヘッダーからトークンを取得
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('認証トークンが提供されていません');
    }

    const token = authHeader.substring(7); // "Bearer " を除去

    // トークンを検証
    const payload = verifyToken(token);

    if (payload.type !== 'access') {
      throw new UnauthorizedError('無効なトークンタイプです');
    }

    // リクエストにユーザー情報を設定
    req.user = {
      id: payload.userId,
      username: payload.username,
      role: payload.role,
    };

    next();
  } catch (error) {
    next(error);
  }
}

// 後方互換性のためのエイリアス
export const authenticate = authMiddleware;

/**
 * 管理者権限チェックミドルウェア
 */
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.user) {
    throw new UnauthorizedError('認証が必要です');
  }

  if (req.user.role !== 'admin') {
    throw new UnauthorizedError('管理者権限が必要です');
  }

  next();
}
