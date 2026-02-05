import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import * as dashboardController from '../controllers/dashboardController';

const router = Router();

/**
 * 全てのルートに認証を適用
 */
router.use(authMiddleware);

/**
 * @route   GET /api/dashboard/summary
 * @desc    ダッシュボードサマリーを取得
 * @access  Private
 */
router.get('/summary', dashboardController.getSummary);

/**
 * @route   GET /api/dashboard/recent-activities
 * @desc    最近の活動ログを取得
 * @access  Private
 */
router.get('/recent-activities', dashboardController.getRecentActivities);

/**
 * @route   GET /api/dashboard/my-next-actions
 * @desc    自分のネクストアクションを取得
 * @access  Private
 */
router.get('/my-next-actions', dashboardController.getMyNextActions);

export default router;
