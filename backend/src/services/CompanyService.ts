import { CompanyRepository } from '../repositories/CompanyRepository';
import { AssignmentRepository } from '../repositories/AssignmentRepository';
import { Company } from '../models/Company';
import { Company as CompanyType } from '@crm/shared';
import { NotFoundError, ForbiddenError } from '../utils/errors';

/**
 * 法人サービス
 */
export class CompanyService {
  private companyRepo: CompanyRepository;
  private assignmentRepo: AssignmentRepository;

  constructor() {
    this.companyRepo = new CompanyRepository();
    this.assignmentRepo = new AssignmentRepository();
  }

  /**
   * 法人一覧を取得
   */
  async getCompanies(
    userId: number,
    userRole: string,
    params: {
      search?: string;
      status?: string;
      industry?: string;
      page?: number;
      limit?: number;
    }
  ): Promise<{ companies: Company[]; total: number; page: number; limit: number }> {
    const { page = 1, limit = 20 } = params;

    // 管理者は全ての法人を取得、一般ユーザーは担当法人のみ
    let result: { companies: Company[]; total: number };

    if (userRole === 'admin') {
      result = this.companyRepo.findAll(params);
    } else {
      // 一般ユーザーの場合は担当法人のみ
      // TODO: 検索やフィルタも適用する必要がある場合は、findByUserIdを拡張
      const companies = this.companyRepo.findByUserId(userId);
      result = {
        companies,
        total: companies.length,
      };
    }

    return {
      ...result,
      page,
      limit,
    };
  }

  /**
   * 法人詳細を取得
   */
  async getCompanyById(id: number, userId: number, userRole: string): Promise<Company> {
    const company = this.companyRepo.findById(id);

    if (!company) {
      throw new NotFoundError('Company not found');
    }

    // 権限チェック：管理者または担当者のみアクセス可能
    if (userRole !== 'admin') {
      const isAssigned = this.assignmentRepo.isUserAssignedToCompany(id, userId);
      if (!isAssigned) {
        throw new ForbiddenError('You do not have permission to access this company');
      }
    }

    return company;
  }

  /**
   * 法人を作成
   */
  async createCompany(
    data: Omit<CompanyType, 'id' | 'created_at' | 'updated_at' | 'deleted_at' | 'created_by'>,
    userId: number
  ): Promise<Company> {
    // 法人を作成（created_byを追加）
    const company = this.companyRepo.create({
      ...data,
      created_by: userId,
    });

    // 作成者を主担当者として自動割り当て
    this.assignmentRepo.create({
      company_id: company.id,
      user_id: userId,
      role: 'primary',
      assigned_by: userId,
    });

    return company;
  }

  /**
   * 法人を更新
   */
  async updateCompany(
    id: number,
    data: Partial<Omit<CompanyType, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>>,
    userId: number,
    userRole: string
  ): Promise<Company> {
    // 存在確認
    const company = this.companyRepo.findById(id);
    if (!company) {
      throw new NotFoundError('Company not found');
    }

    // 権限チェック：管理者または担当者のみ更新可能
    if (userRole !== 'admin') {
      const isAssigned = this.assignmentRepo.isUserAssignedToCompany(id, userId);
      if (!isAssigned) {
        throw new ForbiddenError('You do not have permission to update this company');
      }
    }

    return this.companyRepo.update(id, data);
  }

  /**
   * 法人を削除（論理削除）
   */
  async deleteCompany(id: number, userId: number, userRole: string): Promise<void> {
    // 存在確認
    const company = this.companyRepo.findById(id);
    if (!company) {
      throw new NotFoundError('Company not found');
    }

    // 権限チェック：管理者または主担当者のみ削除可能
    if (userRole !== 'admin') {
      const assignment = this.assignmentRepo.findByCompanyAndUser(id, userId);
      if (!assignment || assignment.role !== 'primary') {
        throw new ForbiddenError('Only the primary contact or admin can delete this company');
      }
    }

    this.companyRepo.delete(id);
  }

  /**
   * 法人に担当者を割り当て
   */
  async assignUser(
    companyId: number,
    assignUserId: number,
    role: 'primary' | 'secondary',
    requestUserId: number,
    requestUserRole: string
  ): Promise<void> {
    // 法人の存在確認
    const company = this.companyRepo.findById(companyId);
    if (!company) {
      throw new NotFoundError('Company not found');
    }

    // 権限チェック：管理者または既存の担当者のみ割り当て可能
    if (requestUserRole !== 'admin') {
      const isAssigned = this.assignmentRepo.isUserAssignedToCompany(companyId, requestUserId);
      if (!isAssigned) {
        throw new ForbiddenError('You do not have permission to assign users to this company');
      }
    }

    this.assignmentRepo.create({
      company_id: companyId,
      user_id: assignUserId,
      role,
      assigned_by: requestUserId,
    });
  }

  /**
   * 法人の担当者割り当てを解除
   */
  async unassignUser(
    companyId: number,
    unassignUserId: number,
    requestUserId: number,
    requestUserRole: string
  ): Promise<void> {
    // 法人の存在確認
    const company = this.companyRepo.findById(companyId);
    if (!company) {
      throw new NotFoundError('Company not found');
    }

    // 権限チェック：管理者のみ割り当て解除可能
    if (requestUserRole !== 'admin') {
      throw new ForbiddenError('Only admin can unassign users');
    }

    this.assignmentRepo.deleteByCompanyAndUser(companyId, unassignUserId);
  }

  /**
   * 法人の担当者一覧を取得
   */
  async getCompanyAssignments(companyId: number, userId: number, userRole: string) {
    // 法人の存在確認
    const company = this.companyRepo.findById(companyId);
    if (!company) {
      throw new NotFoundError('Company not found');
    }

    // 権限チェック：管理者または担当者のみアクセス可能
    if (userRole !== 'admin') {
      const isAssigned = this.assignmentRepo.isUserAssignedToCompany(companyId, userId);
      if (!isAssigned) {
        throw new ForbiddenError('You do not have permission to access this company');
      }
    }

    return this.assignmentRepo.findByCompanyId(companyId);
  }
}
