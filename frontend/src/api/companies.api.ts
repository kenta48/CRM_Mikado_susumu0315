import { apiClient } from './client';
import { Company, ApiResponse, PaginatedResponse } from '@crm/shared';

/**
 * 法人管理API
 */

/**
 * 法人一覧を取得
 */
export const getCompanies = async (params?: {
  search?: string;
  status?: string;
  industry?: string;
  page?: number;
  limit?: number;
}): Promise<PaginatedResponse<Company>> => {
  const response = await apiClient.get<ApiResponse<Company[]>>('/companies', { params });
  return {
    data: response.data.data || [],
    pagination: response.data.pagination!,
  };
};

/**
 * 法人詳細を取得
 */
export const getCompanyById = async (id: number): Promise<Company> => {
  const response = await apiClient.get<ApiResponse<Company>>(`/companies/${id}`);
  return response.data.data!;
};

/**
 * 法人を作成
 */
export const createCompany = async (
  data: Omit<Company, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
): Promise<Company> => {
  const response = await apiClient.post<ApiResponse<Company>>('/companies', data);
  return response.data.data!;
};

/**
 * 法人を更新
 */
export const updateCompany = async (
  id: number,
  data: Partial<Omit<Company, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>>
): Promise<Company> => {
  const response = await apiClient.put<ApiResponse<Company>>(`/companies/${id}`, data);
  return response.data.data!;
};

/**
 * 法人を削除
 */
export const deleteCompany = async (id: number): Promise<void> => {
  await apiClient.delete(`/companies/${id}`);
};

/**
 * 法人に担当者を割り当て
 */
export const assignUserToCompany = async (
  companyId: number,
  userId: number,
  role: 'primary' | 'secondary'
): Promise<void> => {
  await apiClient.post(`/companies/${companyId}/assignments`, {
    user_id: userId,
    role,
  });
};

/**
 * 法人の担当者割り当てを解除
 */
export const unassignUserFromCompany = async (
  companyId: number,
  userId: number
): Promise<void> => {
  await apiClient.delete(`/companies/${companyId}/assignments/${userId}`);
};

/**
 * 法人の担当者一覧を取得
 */
export const getCompanyAssignments = async (companyId: number) => {
  const response = await apiClient.get(`/companies/${companyId}/assignments`);
  return response.data.data;
};
