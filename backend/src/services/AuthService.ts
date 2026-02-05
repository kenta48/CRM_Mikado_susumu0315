import { UserRepository } from '../repositories/UserRepository';
import { hashPassword, comparePassword } from '../utils/password.util';
import { generateAccessToken, generateRefreshToken, verifyToken } from '../utils/jwt.util';
import { UnauthorizedError, ConflictError } from '../utils/errors';
import { UserResponse, CreateUserDto } from '@crm/shared';
import { logger } from '../utils/logger';

/**
 * 認証サービス
 */

export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  /**
   * ログイン
   * @param username ユーザー名
   * @param password パスワード
   * @returns ユーザー情報とトークン
   */
  async login(username: string, password: string): Promise<{
    user: UserResponse;
    access_token: string;
    refresh_token: string;
  }> {
    // ユーザーを取得
    const user = this.userRepository.findByUsername(username);

    if (!user) {
      logger.warn(`Login failed: user not found (${username})`);
      throw new UnauthorizedError('ユーザー名またはパスワードが正しくありません');
    }

    // アクティブかチェック
    if (!user.is_active) {
      logger.warn(`Login failed: user is inactive (${username})`);
      throw new UnauthorizedError('このユーザーは無効化されています');
    }

    // パスワードを検証
    const isValidPassword = await comparePassword(password, user.password_hash);

    if (!isValidPassword) {
      logger.warn(`Login failed: invalid password (${username})`);
      throw new UnauthorizedError('ユーザー名またはパスワードが正しくありません');
    }

    // 最終ログイン日時を更新
    this.userRepository.updateLastLogin(user.id);

    // トークンを生成
    const access_token = generateAccessToken(user.id, user.username, user.role);
    const refresh_token = generateRefreshToken(user.id);

    // パスワードハッシュを除外
    const { password_hash, deleted_at, ...userResponse } = user;

    logger.info(`Login successful: ${username}`);

    return {
      user: userResponse,
      access_token,
      refresh_token,
    };
  }

  /**
   * トークンをリフレッシュ
   * @param refreshToken リフレッシュトークン
   * @returns 新しいアクセストークン
   */
  refreshAccessToken(refreshToken: string): string {
    const payload = verifyToken(refreshToken);

    if (payload.type !== 'refresh') {
      throw new UnauthorizedError('無効なリフレッシュトークンです');
    }

    const user = this.userRepository.findById(payload.userId);

    if (!user) {
      throw new UnauthorizedError('ユーザーが見つかりません');
    }

    if (!user.is_active) {
      throw new UnauthorizedError('このユーザーは無効化されています');
    }

    return generateAccessToken(user.id, user.username, user.role);
  }

  /**
   * 現在のユーザー情報を取得
   * @param userId ユーザーID
   * @returns ユーザー情報
   */
  getCurrentUser(userId: number): UserResponse {
    const user = this.userRepository.findById(userId);

    if (!user) {
      throw new UnauthorizedError('ユーザーが見つかりません');
    }

    const { password_hash, deleted_at, ...userResponse } = user;

    return userResponse;
  }

  /**
   * ユーザー登録（管理者のみ）
   * @param data ユーザー作成データ
   * @returns 作成されたユーザー情報
   */
  async register(data: CreateUserDto): Promise<UserResponse> {
    // ユーザー名の重複チェック
    const existingByUsername = this.userRepository.findByUsername(data.username);
    if (existingByUsername) {
      throw new ConflictError('このユーザー名は既に使用されています');
    }

    // メールアドレスの重複チェック
    const existingByEmail = this.userRepository.findByEmail(data.email);
    if (existingByEmail) {
      throw new ConflictError('このメールアドレスは既に使用されています');
    }

    // パスワードをハッシュ化
    const password_hash = await hashPassword(data.password);

    // ユーザーを作成
    const user = this.userRepository.create({
      username: data.username,
      email: data.email,
      password_hash,
      full_name: data.full_name,
      role: data.role,
      is_active: data.is_active !== undefined ? data.is_active : true,
    });

    const { password_hash: _, deleted_at, ...userResponse } = user;

    logger.info(`User registered: ${user.username}`);

    return userResponse;
  }
}
