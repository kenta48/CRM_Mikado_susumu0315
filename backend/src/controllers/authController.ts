import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/AuthService';
import { config } from '../config/constants';

const authService = new AuthService();

/**
 * ログイン
 * POST /api/auth/login
 */
export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body;

    const result = await authService.login(username, password);

    // リフレッシュトークンをhttpOnlyクッキーに設定
    res.cookie('refresh_token', result.refresh_token, {
      httpOnly: true,
      secure: config.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7日
    });

    res.json({
      success: true,
      user: result.user,
      access_token: result.access_token,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * トークンリフレッシュ
 * POST /api/auth/refresh
 */
export function refreshToken(req: Request, res: Response, next: NextFunction) {
  try {
    const refreshToken = req.cookies.refresh_token;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        error: 'リフレッシュトークンが提供されていません',
      });
    }

    const access_token = authService.refreshAccessToken(refreshToken);

    res.json({
      success: true,
      access_token,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * ログアウト
 * POST /api/auth/logout
 */
export function logout(req: Request, res: Response) {
  // リフレッシュトークンクッキーをクリア
  res.clearCookie('refresh_token');

  res.json({
    success: true,
    message: 'ログアウトしました',
  });
}

/**
 * 現在のユーザー情報を取得
 * GET /api/auth/me
 */
export function getCurrentUser(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: '認証が必要です',
      });
    }

    const user = authService.getCurrentUser(req.user.id);

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * ユーザー登録（管理者のみ）
 * POST /api/auth/register
 */
export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await authService.register(req.body);

    res.status(201).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
}
