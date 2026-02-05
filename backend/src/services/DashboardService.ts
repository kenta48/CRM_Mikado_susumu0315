import db from '../database/connection';

/**
 * ダッシュボードサービス
 */
export class DashboardService {
  private db = db;

  /**
   * ダッシュボードサマリーを取得
   */
  async getSummary(userId: number, userRole: string) {
    // 担当顧客数
    let assignedCompaniesCount = 0;
    if (userRole === 'admin') {
      // 管理者は全顧客数
      const result = this.db.prepare(`
        SELECT COUNT(*) as count
        FROM companies
        WHERE deleted_at IS NULL
      `).get();
      assignedCompaniesCount = result.count;
    } else {
      // 一般ユーザーは担当顧客のみ
      const result = this.db.prepare(`
        SELECT COUNT(DISTINCT ca.company_id) as count
        FROM company_assignments ca
        WHERE ca.user_id = ? AND ca.deleted_at IS NULL
      `).get(userId);
      assignedCompaniesCount = result.count;
    }

    // 活動ログ数（自分が作成したもの）
    const activityResult = this.db.prepare(`
      SELECT COUNT(*) as count
      FROM activity_logs
      WHERE user_id = ? AND deleted_at IS NULL
    `).get(userId);
    const activityLogsCount = activityResult.count;

    // 未完了アクション数（自分が担当する顧客の）
    let nextActionsCount = 0;
    if (userRole === 'admin') {
      // 管理者は全ての未完了アクション
      const result = this.db.prepare(`
        SELECT COUNT(*) as count
        FROM activity_logs
        WHERE next_action IS NOT NULL
          AND next_action_completed = 0
          AND deleted_at IS NULL
      `).get();
      nextActionsCount = result.count;
    } else {
      // 一般ユーザーは自分の担当顧客の未完了アクション
      const result = this.db.prepare(`
        SELECT COUNT(DISTINCT al.id) as count
        FROM activity_logs al
        INNER JOIN company_assignments ca ON al.company_id = ca.company_id
        WHERE ca.user_id = ?
          AND ca.deleted_at IS NULL
          AND al.next_action IS NOT NULL
          AND al.next_action_completed = 0
          AND al.deleted_at IS NULL
      `).get(userId);
      nextActionsCount = result.count;
    }

    return {
      assignedCompaniesCount,
      activityLogsCount,
      nextActionsCount,
    };
  }

  /**
   * 最近の活動ログを取得
   */
  async getRecentActivities(userId: number, userRole: string, limit: number = 10) {
    let sql: string;
    let params: any[];

    if (userRole === 'admin') {
      // 管理者は全ての活動ログ
      sql = `
        SELECT al.*, c.company_name, u.full_name as user_name
        FROM activity_logs al
        INNER JOIN companies c ON al.company_id = c.id
        INNER JOIN users u ON al.user_id = u.id
        WHERE al.deleted_at IS NULL
        ORDER BY al.activity_date DESC
        LIMIT ?
      `;
      params = [limit];
    } else {
      // 一般ユーザーは自分の担当顧客の活動ログ
      sql = `
        SELECT DISTINCT al.*, c.company_name, u.full_name as user_name
        FROM activity_logs al
        INNER JOIN companies c ON al.company_id = c.id
        INNER JOIN users u ON al.user_id = u.id
        INNER JOIN company_assignments ca ON al.company_id = ca.company_id
        WHERE ca.user_id = ?
          AND ca.deleted_at IS NULL
          AND al.deleted_at IS NULL
        ORDER BY al.activity_date DESC
        LIMIT ?
      `;
      params = [userId, limit];
    }

    const rows = this.db.prepare(sql).all(...params);
    return rows;
  }

  /**
   * 自分のネクストアクションを取得
   */
  async getMyNextActions(userId: number, userRole: string, limit: number = 10) {
    let sql: string;
    let params: any[];

    if (userRole === 'admin') {
      // 管理者は全ての未完了アクション
      sql = `
        SELECT al.*, c.company_name, u.full_name as user_name
        FROM activity_logs al
        INNER JOIN companies c ON al.company_id = c.id
        INNER JOIN users u ON al.user_id = u.id
        WHERE al.next_action IS NOT NULL
          AND al.next_action_completed = 0
          AND al.deleted_at IS NULL
        ORDER BY al.next_action_date ASC
        LIMIT ?
      `;
      params = [limit];
    } else {
      // 一般ユーザーは自分の担当顧客の未完了アクション
      sql = `
        SELECT DISTINCT al.*, c.company_name, u.full_name as user_name
        FROM activity_logs al
        INNER JOIN companies c ON al.company_id = c.id
        INNER JOIN users u ON al.user_id = u.id
        INNER JOIN company_assignments ca ON al.company_id = ca.company_id
        WHERE ca.user_id = ?
          AND ca.deleted_at IS NULL
          AND al.next_action IS NOT NULL
          AND al.next_action_completed = 0
          AND al.deleted_at IS NULL
        ORDER BY al.next_action_date ASC
        LIMIT ?
      `;
      params = [userId, limit];
    }

    const rows = this.db.prepare(sql).all(...params);
    return rows;
  }
}
