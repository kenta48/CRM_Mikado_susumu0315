import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * 認証フック
 * AuthContextを簡単に使用するためのフック
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
