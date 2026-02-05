import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { UserResponse } from '@crm/shared';
import * as authApi from '../api/auth.api';

interface AuthContextType {
  user: UserResponse | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * ログイン
   */
  const login = async (username: string, password: string) => {
    try {
      const response = await authApi.login(username, password);

      // アクセストークンを保存
      localStorage.setItem('access_token', response.access_token);

      // ユーザー情報をセット
      setUser(response.user);
    } catch (error: any) {
      console.error('Login failed:', error);
      throw new Error(
        error.response?.data?.error || 'ログインに失敗しました'
      );
    }
  };

  /**
   * ログアウト
   */
  const logout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      // ローカルストレージをクリア
      localStorage.removeItem('access_token');
      setUser(null);
    }
  };

  /**
   * ユーザー情報を再取得
   */
  const refreshUser = async () => {
    try {
      const currentUser = await authApi.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error('Failed to refresh user:', error);
      // トークンが無効な場合はログアウト
      localStorage.removeItem('access_token');
      setUser(null);
    }
  };

  /**
   * 初期化時にユーザー情報を取得
   */
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('access_token');

      if (token) {
        try {
          await refreshUser();
        } catch (error) {
          console.error('Failed to initialize auth:', error);
        }
      }

      setIsLoading(false);
    };

    initAuth();
  }, []);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
