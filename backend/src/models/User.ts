import { User as IUser } from '@crm/shared';

/**
 * Userモデル
 * データベースの users テーブルと対応
 */

export interface UserModel extends IUser {
  password_hash: string;
}

export interface UserCreateData {
  username: string;
  email: string;
  password_hash: string;
  full_name: string;
  role: 'admin' | 'user';
  is_active?: boolean;
}

export interface UserUpdateData {
  email?: string;
  password_hash?: string;
  full_name?: string;
  role?: 'admin' | 'user';
  is_active?: boolean;
  last_login_at?: string;
  updated_at?: string;
}
