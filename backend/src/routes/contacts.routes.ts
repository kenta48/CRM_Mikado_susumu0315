import { Router } from 'express';
import * as contactController from '../controllers/contactController';
import { validateCreateContact, validateUpdateContact } from '../validators/contactValidator';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// 全てのルートに認証が必要
router.use(authMiddleware);

/**
 * GET /api/contacts
 * 担当者一覧を取得（クエリパラメータでcompany_idを指定可能）
 */
router.get('/', contactController.getContacts);

/**
 * GET /api/contacts/:id
 * 担当者詳細を取得
 */
router.get('/:id', contactController.getContactById);

/**
 * POST /api/contacts
 * 担当者を作成
 */
router.post('/', validateCreateContact, contactController.createContact);

/**
 * PUT /api/contacts/:id
 * 担当者を更新
 */
router.put('/:id', validateUpdateContact, contactController.updateContact);

/**
 * DELETE /api/contacts/:id
 * 担当者を削除（論理削除）
 */
router.delete('/:id', contactController.deleteContact);

export default router;
