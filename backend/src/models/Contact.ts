import { Contact as ContactType } from '@crm/shared';

/**
 * 取引先担当者モデル
 */
export class Contact implements ContactType {
  id: number;
  company_id: number;
  last_name: string;
  first_name: string;
  title?: string;
  department?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  is_primary: boolean;
  created_at: string;
  updated_at: string;
  deleted_at?: string;

  constructor(data: ContactType) {
    this.id = data.id;
    this.company_id = data.company_id;
    this.last_name = data.last_name;
    this.first_name = data.first_name;
    this.title = data.title;
    this.department = data.department;
    this.email = data.email;
    this.phone = data.phone;
    this.mobile = data.mobile;
    this.is_primary = data.is_primary;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
    this.deleted_at = data.deleted_at;
  }

  /**
   * データベースの行からContactインスタンスを生成
   */
  static fromRow(row: any): Contact {
    return new Contact({
      id: row.id,
      company_id: row.company_id,
      last_name: row.last_name,
      first_name: row.first_name,
      title: row.title || undefined,
      department: row.department || undefined,
      email: row.email || undefined,
      phone: row.phone || undefined,
      mobile: row.mobile || undefined,
      is_primary: Boolean(row.is_primary),
      created_at: row.created_at,
      updated_at: row.updated_at,
      deleted_at: row.deleted_at || undefined,
    });
  }

  /**
   * フルネームを取得
   */
  get fullName(): string {
    return `${this.last_name} ${this.first_name}`;
  }

  /**
   * APIレスポンス用のJSONに変換
   */
  toJSON(): ContactType {
    return {
      id: this.id,
      company_id: this.company_id,
      last_name: this.last_name,
      first_name: this.first_name,
      title: this.title,
      department: this.department,
      email: this.email,
      phone: this.phone,
      mobile: this.mobile,
      is_primary: this.is_primary,
      created_at: this.created_at,
      updated_at: this.updated_at,
      deleted_at: this.deleted_at,
    };
  }
}
