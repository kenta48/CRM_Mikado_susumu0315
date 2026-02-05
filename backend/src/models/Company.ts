import { Company as CompanyType } from '@crm/shared';

/**
 * 法人モデル
 */
export class Company implements CompanyType {
  id: number;
  company_name: string;
  company_name_kana?: string;
  postal_code?: string;
  prefecture?: string;
  city?: string;
  address_line?: string;
  phone?: string;
  fax?: string;
  email?: string;
  website?: string;
  industry?: string;
  employee_count?: number;
  annual_revenue?: number;
  established_date?: string;
  notes?: string;
  status: 'active' | 'inactive' | 'prospect' | 'lost';
  created_by: number;
  created_at: string;
  updated_at: string;
  deleted_at?: string;

  constructor(data: CompanyType) {
    this.id = data.id;
    this.company_name = data.company_name;
    this.company_name_kana = data.company_name_kana;
    this.postal_code = data.postal_code;
    this.prefecture = data.prefecture;
    this.city = data.city;
    this.address_line = data.address_line;
    this.phone = data.phone;
    this.fax = data.fax;
    this.email = data.email;
    this.website = data.website;
    this.industry = data.industry;
    this.employee_count = data.employee_count;
    this.annual_revenue = data.annual_revenue;
    this.established_date = data.established_date;
    this.notes = data.notes;
    this.status = data.status;
    this.created_by = data.created_by;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
    this.deleted_at = data.deleted_at;
  }

  /**
   * データベースの行からCompanyインスタンスを生成
   */
  static fromRow(row: any): Company {
    return new Company({
      id: row.id,
      company_name: row.company_name,
      company_name_kana: row.company_name_kana,
      postal_code: row.postal_code,
      prefecture: row.prefecture,
      city: row.city,
      address_line: row.address_line,
      phone: row.phone,
      fax: row.fax,
      email: row.email,
      website: row.website,
      industry: row.industry,
      employee_count: row.employee_count,
      annual_revenue: row.annual_revenue,
      established_date: row.established_date,
      notes: row.notes,
      status: row.status,
      created_by: row.created_by,
      created_at: row.created_at,
      updated_at: row.updated_at,
      deleted_at: row.deleted_at,
    });
  }

  /**
   * APIレスポンス用のJSONに変換
   */
  toJSON(): CompanyType {
    return {
      id: this.id,
      company_name: this.company_name,
      company_name_kana: this.company_name_kana,
      postal_code: this.postal_code,
      prefecture: this.prefecture,
      city: this.city,
      address_line: this.address_line,
      phone: this.phone,
      fax: this.fax,
      email: this.email,
      website: this.website,
      industry: this.industry,
      employee_count: this.employee_count,
      annual_revenue: this.annual_revenue,
      established_date: this.established_date,
      notes: this.notes,
      status: this.status,
      created_by: this.created_by,
      created_at: this.created_at,
      updated_at: this.updated_at,
      deleted_at: this.deleted_at,
    };
  }
}
