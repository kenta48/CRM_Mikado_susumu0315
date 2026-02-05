import { body } from 'express-validator';

/**
 * 認証関連のバリデーションルール
 */

export const loginValidator = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('ユーザー名は必須です')
    .isLength({ min: 3, max: 50 })
    .withMessage('ユーザー名は3文字以上50文字以下である必要があります'),

  body('password')
    .notEmpty()
    .withMessage('パスワードは必須です'),
];

export const registerValidator = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('ユーザー名は必須です')
    .isLength({ min: 3, max: 50 })
    .withMessage('ユーザー名は3文字以上50文字以下である必要があります')
    .matches(/^[a-zA-Z0-9_-]+$/)
    .withMessage('ユーザー名は英数字、アンダースコア、ハイフンのみ使用できます'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('メールアドレスは必須です')
    .isEmail()
    .withMessage('有効なメールアドレスを入力してください')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('パスワードは必須です')
    .isLength({ min: 8 })
    .withMessage('パスワードは8文字以上である必要があります')
    .matches(/[a-zA-Z]/)
    .withMessage('パスワードには英字を含める必要があります')
    .matches(/[0-9]/)
    .withMessage('パスワードには数字を含める必要があります'),

  body('full_name')
    .trim()
    .notEmpty()
    .withMessage('氏名は必須です')
    .isLength({ max: 100 })
    .withMessage('氏名は100文字以下である必要があります'),

  body('role')
    .isIn(['admin', 'user'])
    .withMessage('ロールはadminまたはuserである必要があります'),

  body('is_active')
    .optional()
    .isBoolean()
    .withMessage('is_activeはbooleanである必要があります'),
];

export const changePasswordValidator = [
  body('current_password')
    .notEmpty()
    .withMessage('現在のパスワードは必須です'),

  body('new_password')
    .notEmpty()
    .withMessage('新しいパスワードは必須です')
    .isLength({ min: 8 })
    .withMessage('新しいパスワードは8文字以上である必要があります')
    .matches(/[a-zA-Z]/)
    .withMessage('新しいパスワードには英字を含める必要があります')
    .matches(/[0-9]/)
    .withMessage('新しいパスワードには数字を含める必要があります'),
];
