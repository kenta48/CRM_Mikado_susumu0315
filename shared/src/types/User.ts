export interface User {
  id: number;
  username: string;
  email: string;
  full_name: string;
  role: UserRole;
  is_active: boolean;
  last_login_at?: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

export type UserRole = 'admin' | 'user';

export interface CreateUserDto {
  username: string;
  email: string;
  password: string;
  full_name: string;
  role: UserRole;
  is_active?: boolean;
}

export interface UpdateUserDto {
  email?: string;
  full_name?: string;
  role?: UserRole;
  is_active?: boolean;
}

export interface ChangePasswordDto {
  current_password: string;
  new_password: string;
}

// パスワードハッシュを除外したユーザー型
export type UserResponse = Omit<User, 'deleted_at'>;
