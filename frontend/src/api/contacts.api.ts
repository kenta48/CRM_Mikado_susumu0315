import { apiClient } from './client';
import { Contact, ApiResponse, PaginatedResponse } from '@crm/shared';

/**
 * 取引先担当者管理API
 */

/**
 * 担当者一覧を取得
 */
export const getContacts = async (params?: {
  company_id?: number;
  page?: number;
  limit?: number;
}): Promise<PaginatedResponse<Contact>> => {
  const response = await apiClient.get<ApiResponse<Contact[]>>('/contacts', { params });
  return {
    data: response.data.data || [],
    pagination: response.data.pagination!,
  };
};

/**
 * 担当者詳細を取得
 */
export const getContactById = async (id: number): Promise<Contact> => {
  const response = await apiClient.get<ApiResponse<Contact>>(`/contacts/${id}`);
  return response.data.data!;
};

/**
 * 法人の担当者一覧を取得
 */
export const getContactsByCompanyId = async (companyId: number): Promise<Contact[]> => {
  const response = await apiClient.get<ApiResponse<Contact[]>>(`/contacts`, {
    params: { company_id: companyId },
  });
  return response.data.data || [];
};

/**
 * 担当者を作成
 */
export const createContact = async (
  data: Omit<Contact, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
): Promise<Contact> => {
  const response = await apiClient.post<ApiResponse<Contact>>('/contacts', data);
  return response.data.data!;
};

/**
 * 担当者を更新
 */
export const updateContact = async (
  id: number,
  data: Partial<Omit<Contact, 'id' | 'company_id' | 'created_at' | 'updated_at' | 'deleted_at'>>
): Promise<Contact> => {
  const response = await apiClient.put<ApiResponse<Contact>>(`/contacts/${id}`, data);
  return response.data.data!;
};

/**
 * 担当者を削除
 */
export const deleteContact = async (id: number): Promise<void> => {
  await apiClient.delete(`/contacts/${id}`);
};
