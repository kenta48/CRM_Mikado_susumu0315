import db from '../database/connection';

/**
 * 基底リポジトリクラス
 * 全てのリポジトリの共通機能を提供
 */

export abstract class BaseRepository {
  protected db: any;

  constructor() {
    this.db = db;
  }

  /**
   * 論理削除されていないレコードのみを取得するための条件
   */
  protected get notDeletedCondition(): string {
    return 'deleted_at IS NULL';
  }

  /**
   * 現在のタイムスタンプを取得
   */
  protected getCurrentTimestamp(): string {
    return new Date().toISOString();
  }

  /**
   * ページネーション用のOFFSETとLIMITを計算
   */
  protected getPagination(page: number = 1, limit: number = 20): { offset: number; limit: number } {
    const offset = (page - 1) * limit;
    return { offset, limit };
  }
}
