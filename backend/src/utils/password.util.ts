import bcrypt from 'bcrypt';
import { config } from '../config/constants';

/**
 * パスワードのハッシュ化と検証
 */

/**
 * パスワードをハッシュ化
 * @param password プレーンテキストのパスワード
 * @returns ハッシュ化されたパスワード
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, config.BCRYPT_ROUNDS);
}

/**
 * パスワードを検証
 * @param password プレーンテキストのパスワード
 * @param hash ハッシュ化されたパスワード
 * @returns パスワードが一致すればtrue
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * パスワードの強度チェック
 * @param password パスワード
 * @returns パスワードが十分に強力であればtrue
 */
export function validatePasswordStrength(password: string): { valid: boolean; message?: string } {
  if (password.length < 8) {
    return { valid: false, message: 'パスワードは8文字以上である必要があります' };
  }

  // 英数字を含むかチェック
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  if (!hasLetter || !hasNumber) {
    return { valid: false, message: 'パスワードは英字と数字を含む必要があります' };
  }

  return { valid: true };
}
