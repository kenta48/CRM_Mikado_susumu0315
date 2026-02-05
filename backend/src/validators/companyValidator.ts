import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../utils/errors';

/**
 * 法人作成時のバリデーション
 */
export const validateCreateCompany = (req: Request, res: Response, next: NextFunction) => {
  const { company_name, status } = req.body;

  const errors: string[] = [];

  // 必須項目チェック
  if (!company_name || company_name.trim() === '') {
    errors.push('Company name is required');
  }

  if (!status) {
    errors.push('Status is required');
  } else if (!['active', 'inactive', 'prospect'].includes(status)) {
    errors.push('Status must be one of: active, inactive, prospect');
  }

  // 文字列長チェック
  if (company_name && company_name.length > 200) {
    errors.push('Company name must be less than 200 characters');
  }

  // メールアドレス形式チェック
  if (req.body.email && req.body.email.trim() !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(req.body.email)) {
      errors.push('Invalid email format');
    }
  }

  // URL形式チェック
  if (req.body.website && req.body.website.trim() !== '') {
    try {
      new URL(req.body.website);
    } catch {
      errors.push('Invalid website URL format');
    }
  }

  // 数値チェック
  if (req.body.employee_count !== undefined && req.body.employee_count !== null) {
    const count = Number(req.body.employee_count);
    if (isNaN(count) || count < 0) {
      errors.push('Employee count must be a positive number');
    }
  }

  if (req.body.annual_revenue !== undefined && req.body.annual_revenue !== null) {
    const revenue = Number(req.body.annual_revenue);
    if (isNaN(revenue) || revenue < 0) {
      errors.push('Annual revenue must be a positive number');
    }
  }

  if (errors.length > 0) {
    throw new ValidationError(errors.join(', '));
  }

  next();
};

/**
 * 法人更新時のバリデーション
 */
export const validateUpdateCompany = (req: Request, res: Response, next: NextFunction) => {
  const { company_name, status } = req.body;

  const errors: string[] = [];

  // 少なくとも1つのフィールドが更新対象である必要がある
  if (Object.keys(req.body).length === 0) {
    errors.push('At least one field must be provided for update');
  }

  // 各フィールドのバリデーション
  if (company_name !== undefined) {
    if (company_name.trim() === '') {
      errors.push('Company name cannot be empty');
    }
    if (company_name.length > 200) {
      errors.push('Company name must be less than 200 characters');
    }
  }

  if (status !== undefined) {
    if (!['active', 'inactive', 'prospect'].includes(status)) {
      errors.push('Status must be one of: active, inactive, prospect');
    }
  }

  if (req.body.email !== undefined && req.body.email !== null && req.body.email.trim() !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(req.body.email)) {
      errors.push('Invalid email format');
    }
  }

  if (req.body.website !== undefined && req.body.website !== null && req.body.website.trim() !== '') {
    try {
      new URL(req.body.website);
    } catch {
      errors.push('Invalid website URL format');
    }
  }

  if (req.body.employee_count !== undefined && req.body.employee_count !== null) {
    const count = Number(req.body.employee_count);
    if (isNaN(count) || count < 0) {
      errors.push('Employee count must be a positive number');
    }
  }

  if (req.body.annual_revenue !== undefined && req.body.annual_revenue !== null) {
    const revenue = Number(req.body.annual_revenue);
    if (isNaN(revenue) || revenue < 0) {
      errors.push('Annual revenue must be a positive number');
    }
  }

  if (errors.length > 0) {
    throw new ValidationError(errors.join(', '));
  }

  next();
};

/**
 * 担当者割り当て時のバリデーション
 */
export const validateAssignment = (req: Request, res: Response, next: NextFunction) => {
  const { user_id, role } = req.body;

  const errors: string[] = [];

  if (!user_id) {
    errors.push('User ID is required');
  }

  if (!role) {
    errors.push('Role is required');
  } else if (!['primary', 'secondary'].includes(role)) {
    errors.push('Role must be one of: primary, secondary');
  }

  if (errors.length > 0) {
    throw new ValidationError(errors.join(', '));
  }

  next();
};
