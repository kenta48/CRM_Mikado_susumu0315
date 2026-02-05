import jwt from 'jsonwebtoken';
import { config } from '../config/constants';
import { UnauthorizedError } from './errors';
import { UserRole } from '@crm/shared';

/**
 * JWT関連のユーティリティ
 */

interface JwtPayload {
  userId: number;
  username: string;
  role: UserRole;
  type: 'access' | 'refresh';
}

/**
 * アクセストークンを生成
 * @param userId ユーザーID
 * @param username ユーザー名
 * @param role ユーザーロール
 * @returns アクセストークン
 */
export function generateAccessToken(userId: number, username: string, role: UserRole): string {
  const payload: JwtPayload = {
    userId,
    username,
    role,
    type: 'access',
  };

  return jwt.sign(payload, config.JWT_SECRET as string, {
    expiresIn: config.JWT_ACCESS_EXPIRY as string,
  } as jwt.SignOptions);
}

/**
 * リフレッシュトークンを生成
 * @param userId ユーザーID
 * @returns リフレッシュトークン
 */
export function generateRefreshToken(userId: number): string {
  const payload = {
    userId,
    type: 'refresh',
  };

  return jwt.sign(payload, config.JWT_SECRET as string, {
    expiresIn: config.JWT_REFRESH_EXPIRY as string,
  } as jwt.SignOptions);
}

/**
 * トークンを検証
 * @param token JWT トークン
 * @returns デコードされたペイロード
 * @throws UnauthorizedError トークンが無効な場合
 */
export function verifyToken(token: string): JwtPayload {
  try {
    const decoded = jwt.verify(token, config.JWT_SECRET) as JwtPayload;
    return decoded;
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      throw new UnauthorizedError('トークンの有効期限が切れています');
    } else if (error.name === 'JsonWebTokenError') {
      throw new UnauthorizedError('無効なトークンです');
    } else {
      throw new UnauthorizedError('トークンの検証に失敗しました');
    }
  }
}

/**
 * トークンからユーザー情報を取得（検証なし）
 * @param token JWT トークン
 * @returns デコードされたペイロード
 */
export function decodeToken(token: string): JwtPayload | null {
  try {
    return jwt.decode(token) as JwtPayload;
  } catch {
    return null;
  }
}
