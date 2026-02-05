import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../utils/errors';

/**
 * 担当者作成時のバリデーション
 */
export const validateCreateContact = (req: Request, res: Response, next: NextFunction) => {
  const { company_id, last_name, first_name } = req.body;

  const errors: string[] = [];

  // 必須項目チェック
  if (!company_id) {
    errors.push('Company ID is required');
  } else if (isNaN(Number(company_id)) || Number(company_id) <= 0) {
    errors.push('Company ID must be a positive number');
  }

  if (!last_name || last_name.trim() === '') {
    errors.push('Last name is required');
  }

  if (!first_name || first_name.trim() === '') {
    errors.push('First name is required');
  }

  // 文字列長チェック
  if (last_name && last_name.length > 50) {
    errors.push('Last name must be less than 50 characters');
  }

  if (first_name && first_name.length > 50) {
    errors.push('First name must be less than 50 characters');
  }

  if (req.body.title && req.body.title.length > 100) {
    errors.push('Title must be less than 100 characters');
  }

  if (req.body.department && req.body.department.length > 100) {
    errors.push('Department must be less than 100 characters');
  }

  // メールアドレス形式チェック
  if (req.body.email && req.body.email.trim() !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(req.body.email)) {
      errors.push('Invalid email format');
    }
  }

  // 電話番号形式チェック（簡易的）
  if (req.body.phone && req.body.phone.trim() !== '') {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(req.body.phone)) {
      errors.push('Invalid phone format');
    }
  }

  if (req.body.mobile && req.body.mobile.trim() !== '') {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(req.body.mobile)) {
      errors.push('Invalid mobile format');
    }
  }

  // is_primaryのブール値チェック
  if (req.body.is_primary !== undefined && typeof req.body.is_primary !== 'boolean') {
    errors.push('is_primary must be a boolean value');
  }

  if (errors.length > 0) {
    throw new ValidationError(errors.join(', '));
  }

  next();
};

/**
 * 担当者更新時のバリデーション
 */
export const validateUpdateContact = (req: Request, res: Response, next: NextFunction) => {
  const { last_name, first_name } = req.body;

  const errors: string[] = [];

  // 少なくとも1つのフィールドが更新対象である必要がある
  if (Object.keys(req.body).length === 0) {
    errors.push('At least one field must be provided for update');
  }

  // company_idは更新不可
  if (req.body.company_id !== undefined) {
    errors.push('Company ID cannot be updated');
  }

  // 各フィールドのバリデーション
  if (last_name !== undefined) {
    if (last_name.trim() === '') {
      errors.push('Last name cannot be empty');
    }
    if (last_name.length > 50) {
      errors.push('Last name must be less than 50 characters');
    }
  }

  if (first_name !== undefined) {
    if (first_name.trim() === '') {
      errors.push('First name cannot be empty');
    }
    if (first_name.length > 50) {
      errors.push('First name must be less than 50 characters');
    }
  }

  if (req.body.title !== undefined && req.body.title && req.body.title.length > 100) {
    errors.push('Title must be less than 100 characters');
  }

  if (req.body.department !== undefined && req.body.department && req.body.department.length > 100) {
    errors.push('Department must be less than 100 characters');
  }

  if (req.body.email !== undefined && req.body.email !== null && req.body.email.trim() !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(req.body.email)) {
      errors.push('Invalid email format');
    }
  }

  if (req.body.phone !== undefined && req.body.phone !== null && req.body.phone.trim() !== '') {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(req.body.phone)) {
      errors.push('Invalid phone format');
    }
  }

  if (req.body.mobile !== undefined && req.body.mobile !== null && req.body.mobile.trim() !== '') {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(req.body.mobile)) {
      errors.push('Invalid mobile format');
    }
  }

  if (req.body.is_primary !== undefined && typeof req.body.is_primary !== 'boolean') {
    errors.push('is_primary must be a boolean value');
  }

  if (errors.length > 0) {
    throw new ValidationError(errors.join(', '));
  }

  next();
};
