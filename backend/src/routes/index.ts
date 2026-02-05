import { Router } from 'express';
import authRoutes from './auth.routes';
import companiesRoutes from './companies.routes';
import contactsRoutes from './contacts.routes';
import dashboardRoutes from './dashboard.routes';

const router = Router();

/**
 * 全てのルートを集約
 */

// 認証ルート
router.use('/auth', authRoutes);

// ダッシュボードルート
router.use('/dashboard', dashboardRoutes);

// 法人管理ルート
router.use('/companies', companiesRoutes);

// 取引先担当者ルート
router.use('/contacts', contactsRoutes);

// 今後追加するルート
// router.use('/activities', activitiesRoutes);
// router.use('/users', usersRoutes);
// router.use('/dashboard', dashboardRoutes);

export default router;
