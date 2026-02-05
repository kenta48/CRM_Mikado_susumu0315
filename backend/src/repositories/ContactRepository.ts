import { BaseRepository } from './BaseRepository';
import { Contact } from '../models/Contact';
import { Contact as ContactType } from '@crm/shared';

/**
 * 取引先担当者リポジトリ
 */
export class ContactRepository extends BaseRepository {
  /**
   * 担当者一覧を取得（ページネーション対応）
   */
  findAll(params: {
    companyId?: number;
    page?: number;
    limit?: number;
  }): { contacts: Contact[]; total: number } {
    const { companyId, page = 1, limit = 20 } = params;
    const { offset } = this.getPagination(page, limit);

    let whereConditions = [this.notDeletedCondition];
    const queryParams: any[] = [];

    if (companyId) {
      whereConditions.push('company_id = ?');
      queryParams.push(companyId);
    }

    const whereClause = whereConditions.join(' AND ');

    // 総件数を取得
    const countSql = `SELECT COUNT(*) as total FROM contacts WHERE ${whereClause}`;
    const countResult = this.db.prepare(countSql).get(...queryParams);
    const total = countResult.total;

    // データを取得
    const sql = `
      SELECT * FROM contacts
      WHERE ${whereClause}
      ORDER BY is_primary DESC, created_at DESC
      LIMIT ? OFFSET ?
    `;
    const rows = this.db
      .prepare(sql)
      .all(...queryParams, limit, offset);

    const contacts = rows.map((row: any) => Contact.fromRow(row));

    return { contacts, total };
  }

  /**
   * IDで担当者を取得
   */
  findById(id: number): Contact | null {
    const sql = `
      SELECT * FROM contacts
      WHERE id = ? AND ${this.notDeletedCondition}
    `;
    const row = this.db.prepare(sql).get(id);

    return row ? Contact.fromRow(row) : null;
  }

  /**
   * 法人IDで担当者一覧を取得
   */
  findByCompanyId(companyId: number): Contact[] {
    const sql = `
      SELECT * FROM contacts
      WHERE company_id = ? AND ${this.notDeletedCondition}
      ORDER BY is_primary DESC, created_at DESC
    `;
    const rows = this.db.prepare(sql).all(companyId);

    return rows.map((row: any) => Contact.fromRow(row));
  }

  /**
   * 法人の主担当者を取得
   */
  findPrimaryByCompanyId(companyId: number): Contact | null {
    const sql = `
      SELECT * FROM contacts
      WHERE company_id = ? AND is_primary = 1 AND ${this.notDeletedCondition}
      LIMIT 1
    `;
    const row = this.db.prepare(sql).get(companyId);

    return row ? Contact.fromRow(row) : null;
  }

  /**
   * 担当者を作成
   */
  create(data: Omit<ContactType, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>): Contact {
    const now = new Date().toISOString();

    // is_primaryがtrueの場合、同じ法人の他の担当者のis_primaryをfalseにする
    if (data.is_primary) {
      this.unsetPrimaryForCompany(data.company_id);
    }

    const sql = `
      INSERT INTO contacts (
        company_id, last_name, first_name, title, department,
        email, phone, mobile, is_primary, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = this.db.prepare(sql).run(
      data.company_id,
      data.last_name,
      data.first_name,
      data.title || null,
      data.department || null,
      data.email || null,
      data.phone || null,
      data.mobile || null,
      data.is_primary ? 1 : 0,
      now,
      now
    );

    const contact = this.findById(result.lastInsertRowid as number);
    if (!contact) {
      throw new Error('Failed to create contact');
    }

    return contact;
  }

  /**
   * 担当者を更新
   */
  update(id: number, data: Partial<Omit<ContactType, 'id' | 'company_id' | 'created_at' | 'updated_at' | 'deleted_at'>>): Contact {
    const now = new Date().toISOString();

    // is_primaryがtrueの場合、同じ法人の他の担当者のis_primaryをfalseにする
    if (data.is_primary) {
      const contact = this.findById(id);
      if (contact) {
        this.unsetPrimaryForCompany(contact.company_id);
      }
    }

    const updateFields: string[] = [];
    const updateValues: any[] = [];

    if (data.last_name !== undefined) {
      updateFields.push('last_name = ?');
      updateValues.push(data.last_name);
    }
    if (data.first_name !== undefined) {
      updateFields.push('first_name = ?');
      updateValues.push(data.first_name);
    }
    if (data.title !== undefined) {
      updateFields.push('title = ?');
      updateValues.push(data.title);
    }
    if (data.department !== undefined) {
      updateFields.push('department = ?');
      updateValues.push(data.department);
    }
    if (data.email !== undefined) {
      updateFields.push('email = ?');
      updateValues.push(data.email);
    }
    if (data.phone !== undefined) {
      updateFields.push('phone = ?');
      updateValues.push(data.phone);
    }
    if (data.mobile !== undefined) {
      updateFields.push('mobile = ?');
      updateValues.push(data.mobile);
    }
    if (data.is_primary !== undefined) {
      updateFields.push('is_primary = ?');
      updateValues.push(data.is_primary ? 1 : 0);
    }

    updateFields.push('updated_at = ?');
    updateValues.push(now);

    const sql = `
      UPDATE contacts
      SET ${updateFields.join(', ')}
      WHERE id = ? AND ${this.notDeletedCondition}
    `;

    this.db.prepare(sql).run(...updateValues, id);

    const contact = this.findById(id);
    if (!contact) {
      throw new Error('Contact not found after update');
    }

    return contact;
  }

  /**
   * 担当者を論理削除
   */
  delete(id: number): void {
    const now = new Date().toISOString();
    const sql = `
      UPDATE contacts
      SET deleted_at = ?
      WHERE id = ? AND ${this.notDeletedCondition}
    `;

    this.db.prepare(sql).run(now, id);
  }

  /**
   * 法人の他の担当者の主担当フラグを解除
   */
  private unsetPrimaryForCompany(companyId: number): void {
    const sql = `
      UPDATE contacts
      SET is_primary = 0
      WHERE company_id = ? AND ${this.notDeletedCondition}
    `;

    this.db.prepare(sql).run(companyId);
  }
}
