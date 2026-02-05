import { ContactRepository } from '../repositories/ContactRepository';
import { CompanyRepository } from '../repositories/CompanyRepository';
import { AssignmentRepository } from '../repositories/AssignmentRepository';
import { Contact } from '../models/Contact';
import { Contact as ContactType } from '@crm/shared';
import { NotFoundError, ForbiddenError } from '../utils/errors';

/**
 * 取引先担当者サービス
 */
export class ContactService {
  private contactRepo: ContactRepository;
  private companyRepo: CompanyRepository;
  private assignmentRepo: AssignmentRepository;

  constructor() {
    this.contactRepo = new ContactRepository();
    this.companyRepo = new CompanyRepository();
    this.assignmentRepo = new AssignmentRepository();
  }

  /**
   * 担当者一覧を取得
   */
  async getContacts(
    userId: number,
    userRole: string,
    params: {
      companyId?: number;
      page?: number;
      limit?: number;
    }
  ): Promise<{ contacts: Contact[]; total: number; page: number; limit: number }> {
    const { companyId, page = 1, limit = 20 } = params;

    // 法人IDが指定されている場合、権限チェック
    if (companyId) {
      const company = this.companyRepo.findById(companyId);
      if (!company) {
        throw new NotFoundError('Company not found');
      }

      // 管理者または担当者のみアクセス可能
      if (userRole !== 'admin') {
        const isAssigned = this.assignmentRepo.isUserAssignedToCompany(companyId, userId);
        if (!isAssigned) {
          throw new ForbiddenError('You do not have permission to access this company');
        }
      }
    }

    const result = this.contactRepo.findAll(params);

    return {
      ...result,
      page,
      limit,
    };
  }

  /**
   * 担当者詳細を取得
   */
  async getContactById(id: number, userId: number, userRole: string): Promise<Contact> {
    const contact = this.contactRepo.findById(id);

    if (!contact) {
      throw new NotFoundError('Contact not found');
    }

    // 権限チェック：管理者または法人の担当者のみアクセス可能
    if (userRole !== 'admin') {
      const isAssigned = this.assignmentRepo.isUserAssignedToCompany(contact.company_id, userId);
      if (!isAssigned) {
        throw new ForbiddenError('You do not have permission to access this contact');
      }
    }

    return contact;
  }

  /**
   * 担当者を作成
   */
  async createContact(
    data: Omit<ContactType, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>,
    userId: number,
    userRole: string
  ): Promise<Contact> {
    // 法人の存在確認
    const company = this.companyRepo.findById(data.company_id);
    if (!company) {
      throw new NotFoundError('Company not found');
    }

    // 権限チェック：管理者または法人の担当者のみ作成可能
    if (userRole !== 'admin') {
      const isAssigned = this.assignmentRepo.isUserAssignedToCompany(data.company_id, userId);
      if (!isAssigned) {
        throw new ForbiddenError('You do not have permission to add contacts to this company');
      }
    }

    return this.contactRepo.create(data);
  }

  /**
   * 担当者を更新
   */
  async updateContact(
    id: number,
    data: Partial<Omit<ContactType, 'id' | 'company_id' | 'created_at' | 'updated_at' | 'deleted_at'>>,
    userId: number,
    userRole: string
  ): Promise<Contact> {
    // 存在確認
    const contact = this.contactRepo.findById(id);
    if (!contact) {
      throw new NotFoundError('Contact not found');
    }

    // 権限チェック：管理者または法人の担当者のみ更新可能
    if (userRole !== 'admin') {
      const isAssigned = this.assignmentRepo.isUserAssignedToCompany(contact.company_id, userId);
      if (!isAssigned) {
        throw new ForbiddenError('You do not have permission to update this contact');
      }
    }

    return this.contactRepo.update(id, data);
  }

  /**
   * 担当者を削除（論理削除）
   */
  async deleteContact(id: number, userId: number, userRole: string): Promise<void> {
    // 存在確認
    const contact = this.contactRepo.findById(id);
    if (!contact) {
      throw new NotFoundError('Contact not found');
    }

    // 権限チェック：管理者または法人の担当者のみ削除可能
    if (userRole !== 'admin') {
      const isAssigned = this.assignmentRepo.isUserAssignedToCompany(contact.company_id, userId);
      if (!isAssigned) {
        throw new ForbiddenError('You do not have permission to delete this contact');
      }
    }

    this.contactRepo.delete(id);
  }

  /**
   * 法人の担当者一覧を取得
   */
  async getContactsByCompanyId(
    companyId: number,
    userId: number,
    userRole: string
  ): Promise<Contact[]> {
    // 法人の存在確認
    const company = this.companyRepo.findById(companyId);
    if (!company) {
      throw new NotFoundError('Company not found');
    }

    // 権限チェック：管理者または法人の担当者のみアクセス可能
    if (userRole !== 'admin') {
      const isAssigned = this.assignmentRepo.isUserAssignedToCompany(companyId, userId);
      if (!isAssigned) {
        throw new ForbiddenError('You do not have permission to access this company');
      }
    }

    return this.contactRepo.findByCompanyId(companyId);
  }
}
