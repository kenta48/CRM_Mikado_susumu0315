import { BaseRepository } from './BaseRepository';
import { UserModel, UserCreateData, UserUpdateData } from '../models/User';
import { NotFoundError } from '../utils/errors';

/**
 * ユーザーリポジトリ
 */

export class UserRepository extends BaseRepository {
  /**
   * ユーザーをIDで取得
   */
  findById(id: number): UserModel | null {
    const stmt = this.db.prepare(`
      SELECT * FROM users
      WHERE id = ? AND ${this.notDeletedCondition}
    `);
    return stmt.get(id) as UserModel | null;
  }

  /**
   * ユーザーをユーザー名で取得
   */
  findByUsername(username: string): UserModel | null {
    const stmt = this.db.prepare(`
      SELECT * FROM users
      WHERE username = ? AND ${this.notDeletedCondition}
    `);
    return stmt.get(username) as UserModel | null;
  }

  /**
   * ユーザーをメールアドレスで取得
   */
  findByEmail(email: string): UserModel | null {
    const stmt = this.db.prepare(`
      SELECT * FROM users
      WHERE email = ? AND ${this.notDeletedCondition}
    `);
    return stmt.get(email) as UserModel | null;
  }

  /**
   * 全ユーザーを取得
   */
  findAll(): UserModel[] {
    const stmt = this.db.prepare(`
      SELECT * FROM users
      WHERE ${this.notDeletedCondition}
      ORDER BY created_at DESC
    `);
    return stmt.all() as UserModel[];
  }

  /**
   * アクティブなユーザーのみ取得
   */
  findActive(): UserModel[] {
    const stmt = this.db.prepare(`
      SELECT * FROM users
      WHERE is_active = 1 AND ${this.notDeletedCondition}
      ORDER BY created_at DESC
    `);
    return stmt.all() as UserModel[];
  }

  /**
   * ユーザーを作成
   */
  create(data: UserCreateData): UserModel {
    const stmt = this.db.prepare(`
      INSERT INTO users (
        username, email, password_hash, full_name, role, is_active
      ) VALUES (?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      data.username,
      data.email,
      data.password_hash,
      data.full_name,
      data.role,
      data.is_active !== undefined ? data.is_active : true
    );

    const user = this.findById(result.lastInsertRowid as number);
    if (!user) {
      throw new NotFoundError('作成されたユーザーが見つかりません');
    }

    return user;
  }

  /**
   * ユーザーを更新
   */
  update(id: number, data: UserUpdateData): UserModel {
    const updates: string[] = [];
    const values: any[] = [];

    if (data.email !== undefined) {
      updates.push('email = ?');
      values.push(data.email);
    }

    if (data.password_hash !== undefined) {
      updates.push('password_hash = ?');
      values.push(data.password_hash);
    }

    if (data.full_name !== undefined) {
      updates.push('full_name = ?');
      values.push(data.full_name);
    }

    if (data.role !== undefined) {
      updates.push('role = ?');
      values.push(data.role);
    }

    if (data.is_active !== undefined) {
      updates.push('is_active = ?');
      values.push(data.is_active);
    }

    if (data.last_login_at !== undefined) {
      updates.push('last_login_at = ?');
      values.push(data.last_login_at);
    }

    // 常に updated_at を更新
    updates.push('updated_at = ?');
    values.push(this.getCurrentTimestamp());

    values.push(id);

    const stmt = this.db.prepare(`
      UPDATE users
      SET ${updates.join(', ')}
      WHERE id = ? AND ${this.notDeletedCondition}
    `);

    stmt.run(...values);

    const user = this.findById(id);
    if (!user) {
      throw new NotFoundError('ユーザーが見つかりません');
    }

    return user;
  }

  /**
   * ユーザーを論理削除
   */
  delete(id: number): void {
    const stmt = this.db.prepare(`
      UPDATE users
      SET deleted_at = ?
      WHERE id = ? AND ${this.notDeletedCondition}
    `);

    const result = stmt.run(this.getCurrentTimestamp(), id);

    if (result.changes === 0) {
      throw new NotFoundError('ユーザーが見つかりません');
    }
  }

  /**
   * 最終ログイン日時を更新
   */
  updateLastLogin(id: number): void {
    const stmt = this.db.prepare(`
      UPDATE users
      SET last_login_at = ?, updated_at = ?
      WHERE id = ? AND ${this.notDeletedCondition}
    `);

    stmt.run(this.getCurrentTimestamp(), this.getCurrentTimestamp(), id);
  }
}
