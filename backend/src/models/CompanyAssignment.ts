import { CompanyAssignment as CompanyAssignmentType } from '@crm/shared';

/**
 * 法人担当者割り当てモデル
 */
export class CompanyAssignment implements CompanyAssignmentType {
  id: number;
  company_id: number;
  user_id: number;
  role: 'primary' | 'secondary';
  assigned_at: string;
  assigned_by: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;

  constructor(data: CompanyAssignmentType) {
    this.id = data.id;
    this.company_id = data.company_id;
    this.user_id = data.user_id;
    this.role = data.role;
    this.assigned_at = data.assigned_at;
    this.assigned_by = data.assigned_by;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
    this.deleted_at = data.deleted_at;
  }

  /**
   * データベースの行からCompanyAssignmentインスタンスを生成
   */
  static fromRow(row: any): CompanyAssignment {
    return new CompanyAssignment({
      id: row.id,
      company_id: row.company_id,
      user_id: row.user_id,
      role: row.role,
      assigned_at: row.assigned_at,
      assigned_by: row.assigned_by,
      created_at: row.created_at,
      updated_at: row.updated_at,
      deleted_at: row.deleted_at,
    });
  }

  /**
   * APIレスポンス用のJSONに変換
   */
  toJSON(): CompanyAssignmentType {
    return {
      id: this.id,
      company_id: this.company_id,
      user_id: this.user_id,
      role: this.role,
      assigned_at: this.assigned_at,
      assigned_by: this.assigned_by,
      created_at: this.created_at,
      updated_at: this.updated_at,
      deleted_at: this.deleted_at,
    };
  }
}
