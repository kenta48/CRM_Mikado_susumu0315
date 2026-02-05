export interface Contact {
  id: number;
  company_id: number;
  last_name: string;
  first_name: string;
  last_name_kana?: string;
  first_name_kana?: string;
  title?: string;
  department?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  notes?: string;
  is_primary: boolean;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

export interface CreateContactDto {
  company_id: number;
  last_name: string;
  first_name: string;
  last_name_kana?: string;
  first_name_kana?: string;
  title?: string;
  department?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  notes?: string;
  is_primary?: boolean;
}

export interface UpdateContactDto extends Partial<Omit<CreateContactDto, 'company_id'>> {}

export interface ContactResponse extends Omit<Contact, 'deleted_at'> {
  full_name?: string; // フロントエンドで使用する結合名
}
