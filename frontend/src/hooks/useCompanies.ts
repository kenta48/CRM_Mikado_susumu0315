import { useState, useEffect } from 'react';
import { Company } from '@crm/shared';
import * as companiesApi from '../api/companies.api';

/**
 * 法人管理フック
 */
export function useCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 20,
    totalPages: 0,
  });

  /**
   * 法人一覧を取得
   */
  const fetchCompanies = async (params?: {
    search?: string;
    status?: string;
    industry?: string;
    page?: number;
    limit?: number;
  }) => {
    try {
      setLoading(true);
      setError(null);
      const response = await companiesApi.getCompanies(params);
      setCompanies(response.data);
      setPagination(response.pagination);
    } catch (err: any) {
      setError(err.response?.data?.message || '法人一覧の取得に失敗しました');
      console.error('Failed to fetch companies:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * 法人を作成
   */
  const createCompany = async (
    data: Omit<Company, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
  ): Promise<Company | null> => {
    try {
      setLoading(true);
      setError(null);
      const company = await companiesApi.createCompany(data);
      // 一覧を再取得
      await fetchCompanies({ page: pagination.page, limit: pagination.limit });
      return company;
    } catch (err: any) {
      setError(err.response?.data?.message || '法人の作成に失敗しました');
      console.error('Failed to create company:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * 法人を更新
   */
  const updateCompany = async (
    id: number,
    data: Partial<Omit<Company, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>>
  ): Promise<Company | null> => {
    try {
      setLoading(true);
      setError(null);
      const company = await companiesApi.updateCompany(id, data);
      // 一覧を更新
      setCompanies((prev) =>
        prev.map((c) => (c.id === id ? company : c))
      );
      return company;
    } catch (err: any) {
      setError(err.response?.data?.message || '法人の更新に失敗しました');
      console.error('Failed to update company:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * 法人を削除
   */
  const deleteCompany = async (id: number): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      await companiesApi.deleteCompany(id);
      // 一覧から削除
      setCompanies((prev) => prev.filter((c) => c.id !== id));
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || '法人の削除に失敗しました');
      console.error('Failed to delete company:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    companies,
    loading,
    error,
    pagination,
    fetchCompanies,
    createCompany,
    updateCompany,
    deleteCompany,
  };
}

/**
 * 単一法人取得フック
 */
export function useCompany(id: number) {
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await companiesApi.getCompanyById(id);
        setCompany(data);
      } catch (err: any) {
        setError(err.response?.data?.message || '法人の取得に失敗しました');
        console.error('Failed to fetch company:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCompany();
    }
  }, [id]);

  return {
    company,
    loading,
    error,
  };
}
