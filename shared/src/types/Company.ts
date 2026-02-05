export interface Company {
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
  status: CompanyStatus;
  created_by: number;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

export type CompanyStatus = 'active' | 'inactive' | 'prospect' | 'lost';

export interface CreateCompanyDto {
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
  status?: CompanyStatus;
}

export interface UpdateCompanyDto extends Partial<CreateCompanyDto> {}

export interface CompanySearchParams {
  query?: string;
  status?: CompanyStatus;
  industry?: string;
  page?: number;
  limit?: number;
  sort_by?: 'company_name' | 'created_at' | 'updated_at';
  sort_order?: 'asc' | 'desc';
}

export interface CompanyResponse extends Omit<Company, 'deleted_at'> {
  // 追加のリレーション情報があればここに追加
}

export interface CompanyAssignment {
  id: number;
  company_id: number;
  user_id: number;
  role: 'primary' | 'secondary';
  assigned_at: string;
  assigned_by: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
