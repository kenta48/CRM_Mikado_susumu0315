import { Request, Response, NextFunction } from 'express';
import { CompanyService } from '../services/CompanyService';

const companyService = new CompanyService();

/**
 * 法人一覧を取得
 */
export const getCompanies = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;

    const { search, status, industry, page, limit } = req.query;

    const result = await companyService.getCompanies(userId, userRole, {
      search: search as string,
      status: status as string,
      industry: industry as string,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });

    res.json({
      success: true,
      data: result.companies.map((c) => c.toJSON()),
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: Math.ceil(result.total / result.limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 法人詳細を取得
 */
export const getCompanyById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const companyId = Number(req.params.id);

    const company = await companyService.getCompanyById(companyId, userId, userRole);

    res.json({
      success: true,
      data: company.toJSON(),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 法人を作成
 */
export const createCompany = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;

    const company = await companyService.createCompany(req.body, userId);

    res.status(201).json({
      success: true,
      data: company.toJSON(),
      message: 'Company created successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 法人を更新
 */
export const updateCompany = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const companyId = Number(req.params.id);

    const company = await companyService.updateCompany(companyId, req.body, userId, userRole);

    res.json({
      success: true,
      data: company.toJSON(),
      message: 'Company updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 法人を削除
 */
export const deleteCompany = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const companyId = Number(req.params.id);

    await companyService.deleteCompany(companyId, userId, userRole);

    res.json({
      success: true,
      message: 'Company deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 法人に担当者を割り当て
 */
export const assignUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const companyId = Number(req.params.id);
    const { user_id, role } = req.body;

    await companyService.assignUser(companyId, user_id, role, userId, userRole);

    res.json({
      success: true,
      message: 'User assigned to company successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 法人の担当者割り当てを解除
 */
export const unassignUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const companyId = Number(req.params.id);
    const unassignUserId = Number(req.params.userId);

    await companyService.unassignUser(companyId, unassignUserId, userId, userRole);

    res.json({
      success: true,
      message: 'User unassigned from company successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 法人の担当者一覧を取得
 */
export const getCompanyAssignments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const companyId = Number(req.params.id);

    const assignments = await companyService.getCompanyAssignments(companyId, userId, userRole);

    res.json({
      success: true,
      data: assignments.map((a) => a.toJSON()),
    });
  } catch (error) {
    next(error);
  }
};
