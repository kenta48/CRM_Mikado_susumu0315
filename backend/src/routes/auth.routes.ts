import { Router } from 'express';
import * as authController from '../controllers/authController';
import { loginValidator, registerValidator } from '../validators/authValidator';
import { validateRequest } from '../middleware/validation.middleware';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const router = Router();

/**
 * 認証関連のルート
 */

// ログイン（認証不要）
router.post(
  '/login',
  loginValidator,
  validateRequest,
  authController.login
);

// トークンリフレッシュ（認証不要、クッキーからリフレッシュトークンを取得）
router.post(
  '/refresh',
  authController.refreshToken
);

// ログアウト（認証不要）
router.post(
  '/logout',
  authController.logout
);

// 現在のユーザー情報取得（認証必須）
router.get(
  '/me',
  authenticate,
  authController.getCurrentUser
);

// ユーザー登録（管理者のみ）
router.post(
  '/register',
  authenticate,
  requireAdmin,
  registerValidator,
  validateRequest,
  authController.register
);

export default router;
