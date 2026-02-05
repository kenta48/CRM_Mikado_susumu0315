import { useState, useEffect } from 'react';
import { Contact } from '@crm/shared/types/Contact';
import * as contactsApi from '../api/contacts.api';

/**
 * 取引先担当者管理フック
 */
export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 20,
    totalPages: 0,
  });

  /**
   * 担当者一覧を取得
   */
  const fetchContacts = async (params?: {
    company_id?: number;
    page?: number;
    limit?: number;
  }) => {
    try {
      setLoading(true);
      setError(null);
      const response = await contactsApi.getContacts(params);
      setContacts(response.data);
      setPagination(response.pagination);
    } catch (err: any) {
      setError(err.response?.data?.message || '担当者一覧の取得に失敗しました');
      console.error('Failed to fetch contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * 担当者を作成
   */
  const createContact = async (
    data: Omit<Contact, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
  ): Promise<Contact | null> => {
    try {
      setLoading(true);
      setError(null);
      const contact = await contactsApi.createContact(data);
      // 一覧を再取得
      await fetchContacts({ page: pagination.page, limit: pagination.limit });
      return contact;
    } catch (err: any) {
      setError(err.response?.data?.message || '担当者の作成に失敗しました');
      console.error('Failed to create contact:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * 担当者を更新
   */
  const updateContact = async (
    id: number,
    data: Partial<Omit<Contact, 'id' | 'company_id' | 'created_at' | 'updated_at' | 'deleted_at'>>
  ): Promise<Contact | null> => {
    try {
      setLoading(true);
      setError(null);
      const contact = await contactsApi.updateContact(id, data);
      // 一覧を更新
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? contact : c))
      );
      return contact;
    } catch (err: any) {
      setError(err.response?.data?.message || '担当者の更新に失敗しました');
      console.error('Failed to update contact:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * 担当者を削除
   */
  const deleteContact = async (id: number): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      await contactsApi.deleteContact(id);
      // 一覧から削除
      setContacts((prev) => prev.filter((c) => c.id !== id));
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || '担当者の削除に失敗しました');
      console.error('Failed to delete contact:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    contacts,
    loading,
    error,
    pagination,
    fetchContacts,
    createContact,
    updateContact,
    deleteContact,
  };
}

/**
 * 法人の担当者一覧取得フック
 */
export function useContactsByCompany(companyId: number) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await contactsApi.getContactsByCompanyId(companyId);
        setContacts(data);
      } catch (err: any) {
        setError(err.response?.data?.message || '担当者の取得に失敗しました');
        console.error('Failed to fetch contacts:', err);
      } finally {
        setLoading(false);
      }
    };

    if (companyId) {
      fetchContacts();
    }
  }, [companyId]);

  return {
    contacts,
    loading,
    error,
  };
}

/**
 * 単一担当者取得フック
 */
export function useContact(id: number) {
  const [contact, setContact] = useState<Contact | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await contactsApi.getContactById(id);
        setContact(data);
      } catch (err: any) {
        setError(err.response?.data?.message || '担当者の取得に失敗しました');
        console.error('Failed to fetch contact:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchContact();
    }
  }, [id]);

  return {
    contact,
    loading,
    error,
  };
}
