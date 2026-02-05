import { apiClient } from './client';
import { ApiResponse } from '@crm/shared';

/**
 * ダッシュボードAPI
 */

export interface DashboardSummary {
  assignedCompaniesCount: number;
  activityLogsCount: number;
  nextActionsCount: number;
}

/**
 * ダッシュボードサマリーを取得
 */
export const getDashboardSummary = async (): Promise<DashboardSummary> => {
  const response = await apiClient.get<ApiResponse<DashboardSummary>>('/dashboard/summary');
  return response.data.data!;
};

/**
 * 最近の活動ログを取得
 */
export const getRecentActivities = async (limit?: number): Promise<any[]> => {
  const response = await apiClient.get<ApiResponse<any[]>>('/dashboard/recent-activities', {
    params: { limit },
  });
  return response.data.data || [];
};

/**
 * 自分のネクストアクションを取得
 */
export const getMyNextActions = async (limit?: number): Promise<any[]> => {
  const response = await apiClient.get<ApiResponse<any[]>>('/dashboard/my-next-actions', {
    params: { limit },
  });
  return response.data.data || [];
};
