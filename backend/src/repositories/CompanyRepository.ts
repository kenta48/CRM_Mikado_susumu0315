import { BaseRepository } from './BaseRepository';
import { Company } from '../models/Company';
import { Company as CompanyType } from '@crm/shared';

/**
 * 法人リポジトリ
 */
export class CompanyRepository extends BaseRepository {
  /**
   * 法人一覧を取得（検索・フィルタ・ページネーション対応）
   */
  findAll(params: {
    search?: string;
    status?: string;
    industry?: string;
    page?: number;
    limit?: number;
  }): { companies: Company[]; total: number } {
    const { search, status, industry, page = 1, limit = 20 } = params;
    const { offset } = this.getPagination(page, limit);

    let whereConditions = [this.notDeletedCondition];
    const queryParams: any[] = [];

    if (search) {
      whereConditions.push(
        '(company_name LIKE ? OR email LIKE ? OR phone LIKE ?)'
      );
      const searchPattern = `%${search}%`;
      queryParams.push(searchPattern, searchPattern, searchPattern);
    }

    if (status) {
      whereConditions.push('status = ?');
      queryParams.push(status);
    }

    if (industry) {
      whereConditions.push('industry = ?');
      queryParams.push(industry);
    }

    const whereClause = whereConditions.join(' AND ');

    // 総件数を取得
    const countSql = `SELECT COUNT(*) as total FROM companies WHERE ${whereClause}`;
    const countResult = this.db.prepare(countSql).get(...queryParams);
    const total = countResult.total;

    // データを取得
    const sql = `
      SELECT * FROM companies
      WHERE ${whereClause}
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `;
    const rows = this.db
      .prepare(sql)
      .all(...queryParams, limit, offset);

    const companies = rows.map((row: any) => Company.fromRow(row));

    return { companies, total };
  }

  /**
   * IDで法人を取得
   */
  findById(id: number): Company | null {
    const sql = `
      SELECT * FROM companies
      WHERE id = ? AND ${this.notDeletedCondition}
    `;
    const row = this.db.prepare(sql).get(id);

    return row ? Company.fromRow(row) : null;
  }

  /**
   * 法人を作成
   */
  create(data: Omit<CompanyType, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>): Company {
    const now = new Date().toISOString();
    const sql = `
      INSERT INTO companies (
        company_name, company_name_kana, postal_code, prefecture, city, address_line,
        phone, fax, email, website, industry, employee_count, annual_revenue,
        established_date, notes, status, created_by, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = this.db.prepare(sql).run(
      data.company_name,
      data.company_name_kana || null,
      data.postal_code || null,
      data.prefecture || null,
      data.city || null,
      data.address_line || null,
      data.phone || null,
      data.fax || null,
      data.email || null,
      data.website || null,
      data.industry || null,
      data.employee_count || null,
      data.annual_revenue || null,
      data.established_date || null,
      data.notes || null,
      data.status,
      data.created_by,
      now,
      now
    );

    const company = this.findById(result.lastInsertRowid as number);
    if (!company) {
      throw new Error('Failed to create company');
    }

    return company;
  }

  /**
   * 法人を更新
   */
  update(id: number, data: Partial<Omit<CompanyType, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>>): Company {
    const now = new Date().toISOString();

    const updateFields: string[] = [];
    const updateValues: any[] = [];

    if (data.company_name !== undefined) {
      updateFields.push('company_name = ?');
      updateValues.push(data.company_name);
    }
    if (data.company_name_kana !== undefined) {
      updateFields.push('company_name_kana = ?');
      updateValues.push(data.company_name_kana);
    }
    if (data.postal_code !== undefined) {
      updateFields.push('postal_code = ?');
      updateValues.push(data.postal_code);
    }
    if (data.prefecture !== undefined) {
      updateFields.push('prefecture = ?');
      updateValues.push(data.prefecture);
    }
    if (data.city !== undefined) {
      updateFields.push('city = ?');
      updateValues.push(data.city);
    }
    if (data.address_line !== undefined) {
      updateFields.push('address_line = ?');
      updateValues.push(data.address_line);
    }
    if (data.phone !== undefined) {
      updateFields.push('phone = ?');
      updateValues.push(data.phone);
    }
    if (data.fax !== undefined) {
      updateFields.push('fax = ?');
      updateValues.push(data.fax);
    }
    if (data.email !== undefined) {
      updateFields.push('email = ?');
      updateValues.push(data.email);
    }
    if (data.website !== undefined) {
      updateFields.push('website = ?');
      updateValues.push(data.website);
    }
    if (data.industry !== undefined) {
      updateFields.push('industry = ?');
      updateValues.push(data.industry);
    }
    if (data.employee_count !== undefined) {
      updateFields.push('employee_count = ?');
      updateValues.push(data.employee_count);
    }
    if (data.annual_revenue !== undefined) {
      updateFields.push('annual_revenue = ?');
      updateValues.push(data.annual_revenue);
    }
    if (data.established_date !== undefined) {
      updateFields.push('established_date = ?');
      updateValues.push(data.established_date);
    }
    if (data.notes !== undefined) {
      updateFields.push('notes = ?');
      updateValues.push(data.notes);
    }
    if (data.status !== undefined) {
      updateFields.push('status = ?');
      updateValues.push(data.status);
    }

    updateFields.push('updated_at = ?');
    updateValues.push(now);

    const sql = `
      UPDATE companies
      SET ${updateFields.join(', ')}
      WHERE id = ? AND ${this.notDeletedCondition}
    `;

    this.db.prepare(sql).run(...updateValues, id);

    const company = this.findById(id);
    if (!company) {
      throw new Error('Company not found after update');
    }

    return company;
  }

  /**
   * 法人を論理削除
   */
  delete(id: number): void {
    const now = new Date().toISOString();
    const sql = `
      UPDATE companies
      SET deleted_at = ?
      WHERE id = ? AND ${this.notDeletedCondition}
    `;

    this.db.prepare(sql).run(now, id);
  }

  /**
   * ユーザーが担当している法人一覧を取得
   */
  findByUserId(userId: number): Company[] {
    const sql = `
      SELECT c.* FROM companies c
      INNER JOIN company_assignments ca ON c.id = ca.company_id
      WHERE ca.user_id = ?
        AND c.${this.notDeletedCondition}
        AND ca.${this.notDeletedCondition}
      ORDER BY c.created_at DESC
    `;

    const rows = this.db.prepare(sql).all(userId);
    return rows.map((row: any) => Company.fromRow(row));
  }

  /**
   * 特定の業種の法人数を取得
   */
  countByIndustry(): { industry: string; count: number }[] {
    const sql = `
      SELECT industry, COUNT(*) as count
      FROM companies
      WHERE ${this.notDeletedCondition} AND industry IS NOT NULL
      GROUP BY industry
      ORDER BY count DESC
    `;

    return this.db.prepare(sql).all();
  }
}
