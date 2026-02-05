import apiClient from './client';
import { LoginRequest, LoginResponse, ApiResponse, UserResponse } from '@crm/shared';

/**
 * ログイン
 */
export async function login(username: string, password: string): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>('/auth/login', {
    username,
    password,
  });
  return response.data;
}

/**
 * ログアウト
 */
export async function logout(): Promise<void> {
  await apiClient.post('/auth/logout');
}

/**
 * 現在のユーザー情報を取得
 */
export async function getCurrentUser(): Promise<UserResponse> {
  const response = await apiClient.get<ApiResponse<UserResponse>>('/auth/me');
  return response.data.user!;
}

/**
 * トークンをリフレッシュ
 */
export async function refreshToken(): Promise<string> {
  const response = await apiClient.post<{ success: boolean; access_token: string }>('/auth/refresh');
  return response.data.access_token;
}
