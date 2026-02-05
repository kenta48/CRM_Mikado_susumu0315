import { BaseRepository } from './BaseRepository';
import { CompanyAssignment } from '../models/CompanyAssignment';
import { CompanyAssignment as CompanyAssignmentType } from '@crm/shared';

/**
 * 法人担当者割り当てリポジトリ
 */
export class AssignmentRepository extends BaseRepository {
  /**
   * 法人の担当者割り当て一覧を取得
   */
  findByCompanyId(companyId: number): CompanyAssignment[] {
    const sql = `
      SELECT * FROM company_assignments
      WHERE company_id = ? AND ${this.notDeletedCondition}
      ORDER BY role ASC, assigned_at DESC
    `;
    const rows = this.db.prepare(sql).all(companyId);

    return rows.map((row: any) => CompanyAssignment.fromRow(row));
  }

  /**
   * ユーザーの担当法人割り当て一覧を取得
   */
  findByUserId(userId: number): CompanyAssignment[] {
    const sql = `
      SELECT * FROM company_assignments
      WHERE user_id = ? AND ${this.notDeletedCondition}
      ORDER BY assigned_at DESC
    `;
    const rows = this.db.prepare(sql).all(userId);

    return rows.map((row: any) => CompanyAssignment.fromRow(row));
  }

  /**
   * 特定の法人にユーザーが割り当てられているか確認
   */
  findByCompanyAndUser(companyId: number, userId: number): CompanyAssignment | null {
    const sql = `
      SELECT * FROM company_assignments
      WHERE company_id = ? AND user_id = ? AND ${this.notDeletedCondition}
      LIMIT 1
    `;
    const row = this.db.prepare(sql).get(companyId, userId);

    return row ? CompanyAssignment.fromRow(row) : null;
  }

  /**
   * IDで割り当てを取得
   */
  findById(id: number): CompanyAssignment | null {
    const sql = `
      SELECT * FROM company_assignments
      WHERE id = ? AND ${this.notDeletedCondition}
    `;
    const row = this.db.prepare(sql).get(id);

    return row ? CompanyAssignment.fromRow(row) : null;
  }

  /**
   * 担当者を割り当て
   */
  create(data: Omit<CompanyAssignmentType, 'id' | 'assigned_at' | 'created_at' | 'updated_at' | 'deleted_at'>): CompanyAssignment {
    const now = new Date().toISOString();

    // 既に割り当てられているか確認
    const existing = this.findByCompanyAndUser(data.company_id, data.user_id);
    if (existing) {
      // 既に存在する場合はそれを返す
      return existing;
    }

    const sql = `
      INSERT INTO company_assignments (
        company_id, user_id, role, assigned_by, assigned_at, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const result = this.db.prepare(sql).run(
      data.company_id,
      data.user_id,
      data.role,
      data.assigned_by,
      now,
      now,
      now
    );

    const assignment = this.findById(result.lastInsertRowid as number);
    if (!assignment) {
      throw new Error('Failed to create assignment');
    }

    return assignment;
  }

  /**
   * 割り当てを更新（役割変更）
   */
  update(id: number, role: 'primary' | 'secondary'): CompanyAssignment {
    const sql = `
      UPDATE company_assignments
      SET role = ?
      WHERE id = ? AND ${this.notDeletedCondition}
    `;

    this.db.prepare(sql).run(role, id);

    const assignment = this.findById(id);
    if (!assignment) {
      throw new Error('Assignment not found after update');
    }

    return assignment;
  }

  /**
   * 割り当てを削除（論理削除）
   */
  delete(id: number): void {
    const now = new Date().toISOString();
    const sql = `
      UPDATE company_assignments
      SET deleted_at = ?
      WHERE id = ? AND ${this.notDeletedCondition}
    `;

    this.db.prepare(sql).run(now, id);
  }

  /**
   * 法人とユーザーの組み合わせで割り当てを削除
   */
  deleteByCompanyAndUser(companyId: number, userId: number): void {
    const now = new Date().toISOString();
    const sql = `
      UPDATE company_assignments
      SET deleted_at = ?
      WHERE company_id = ? AND user_id = ? AND ${this.notDeletedCondition}
    `;

    this.db.prepare(sql).run(now, companyId, userId);
  }

  /**
   * ユーザーが法人の担当者かどうかを確認
   */
  isUserAssignedToCompany(companyId: number, userId: number): boolean {
    const assignment = this.findByCompanyAndUser(companyId, userId);
    return assignment !== null;
  }

  /**
   * ユーザーの担当法人数を取得
   */
  countByUserId(userId: number): number {
    const sql = `
      SELECT COUNT(*) as count
      FROM company_assignments
      WHERE user_id = ? AND ${this.notDeletedCondition}
    `;
    const result = this.db.prepare(sql).get(userId);

    return result.count;
  }
}
