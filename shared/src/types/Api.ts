import { UserResponse } from './User';

// 標準的なAPIレスポンス
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// ページネーション情報
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
}

// ページネーション付きレスポンス
export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: PaginationMeta;
}

// 認証関連
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  user: UserResponse;
  access_token: string;
}

export interface RefreshTokenResponse {
  success: boolean;
  access_token: string;
}

// エラーレスポンス
export interface ErrorResponse {
  success: false;
  error: string;
  message: string;
  details?: any;
}

// バリデーションエラー
export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationErrorResponse extends ErrorResponse {
  errors: ValidationError[];
}
