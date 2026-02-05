import { Router } from 'express';
import * as companyController from '../controllers/companyController';
import { validateCreateCompany, validateUpdateCompany, validateAssignment } from '../validators/companyValidator';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// 全てのルートに認証が必要
router.use(authMiddleware);

/**
 * GET /api/companies
 * 法人一覧を取得
 */
router.get('/', companyController.getCompanies);

/**
 * GET /api/companies/:id
 * 法人詳細を取得
 */
router.get('/:id', companyController.getCompanyById);

/**
 * POST /api/companies
 * 法人を作成
 */
router.post('/', validateCreateCompany, companyController.createCompany);

/**
 * PUT /api/companies/:id
 * 法人を更新
 */
router.put('/:id', validateUpdateCompany, companyController.updateCompany);

/**
 * DELETE /api/companies/:id
 * 法人を削除（論理削除）
 */
router.delete('/:id', companyController.deleteCompany);

/**
 * POST /api/companies/:id/assignments
 * 法人に担当者を割り当て
 */
router.post('/:id/assignments', validateAssignment, companyController.assignUser);

/**
 * DELETE /api/companies/:id/assignments/:userId
 * 法人の担当者割り当てを解除
 */
router.delete('/:id/assignments/:userId', companyController.unassignUser);

/**
 * GET /api/companies/:id/assignments
 * 法人の担当者一覧を取得
 */
router.get('/:id/assignments', companyController.getCompanyAssignments);

export default router;
