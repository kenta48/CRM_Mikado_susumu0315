import initSqlJs, { Database as SqlJsDatabase } from 'sql.js';
import path from 'path';
import fs from 'fs';

const DB_PATH = process.env.DB_PATH || './data/crm.db';
const dbDir = path.dirname(DB_PATH);

// データベースディレクトリが存在しない場合は作成
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

let db: SqlJsDatabase;

/**
 * sql.jsのDatabase互換ラッパー
 */
class DatabaseWrapper {
  private sqlDb: SqlJsDatabase;
  private dbPath: string;

  constructor(sqlDb: SqlJsDatabase, dbPath: string) {
    this.sqlDb = sqlDb;
    this.dbPath = dbPath;
  }

  /**
   * SQLクエリを実行（結果を返さない）
   */
  exec(sql: string): void {
    this.sqlDb.run(sql);
    this.saveToFile();
  }

  /**
   * プリペアドステートメントを作成
   */
  prepare(sql: string) {
    const self = this;
    return {
      run(...params: any[]) {
        const stmt = self.sqlDb.prepare(sql);
        stmt.bind(params);
        stmt.step();
        const changes = self.sqlDb.getRowsModified();
        const lastInsertRowid = self.sqlDb.exec("SELECT last_insert_rowid() as id")[0]?.values[0]?.[0] as number;
        stmt.free();
        self.saveToFile();
        return { changes, lastInsertRowid };
      },
      get(...params: any[]) {
        const stmt = self.sqlDb.prepare(sql);
        stmt.bind(params);
        let result: any = null;
        if (stmt.step()) {
          const columns = stmt.getColumnNames();
          const values = stmt.get();
          result = {};
          columns.forEach((col: string, idx: number) => {
            result[col] = values[idx];
          });
        }
        stmt.free();
        return result;
      },
      all(...params: any[]) {
        const stmt = self.sqlDb.prepare(sql);
        stmt.bind(params);
        const results: any[] = [];
        while (stmt.step()) {
          const columns = stmt.getColumnNames();
          const values = stmt.get();
          const row: any = {};
          columns.forEach((col: string, idx: number) => {
            row[col] = values[idx];
          });
          results.push(row);
        }
        stmt.free();
        return results;
      }
    };
  }

  /**
   * PRAGMAを実行
   */
  pragma(pragma: string, options?: { simple?: boolean }): any {
    const result = this.sqlDb.exec(`PRAGMA ${pragma}`);
    if (options?.simple && result.length > 0 && result[0].values.length > 0) {
      return result[0].values[0][0];
    }
    return result;
  }

  /**
   * データベースをファイルに保存
   */
  saveToFile(): void {
    const data = this.sqlDb.export();
    fs.writeFileSync(this.dbPath, data);
  }

  /**
   * データベースを閉じる
   */
  close(): void {
    this.saveToFile();
    this.sqlDb.close();
  }
}

/**
 * データベース初期化関数
 */
async function initDatabase(): Promise<DatabaseWrapper> {
  const SQL = await initSqlJs();

  let sqlDb: SqlJsDatabase;

  // 既存のデータベースファイルがあれば読み込む
  if (fs.existsSync(DB_PATH)) {
    const buffer = fs.readFileSync(DB_PATH);
    sqlDb = new SQL.Database(buffer);
    console.log(`Database loaded from: ${DB_PATH}`);
  } else {
    sqlDb = new SQL.Database();
    console.log(`New database created: ${DB_PATH}`);
  }

  const wrapper = new DatabaseWrapper(sqlDb, DB_PATH);

  // 外部キー制約を有効化
  wrapper.pragma('foreign_keys = ON');

  console.log(`Database connected: ${DB_PATH}`);
  console.log(`Foreign keys: ${wrapper.pragma('foreign_keys', { simple: true })}`);

  return wrapper;
}

// データベースインスタンスを初期化（同期的に扱えるようにグローバル変数として保持）
let dbInstance: DatabaseWrapper | null = null;

const dbPromise = initDatabase().then(instance => {
  dbInstance = instance;
  return instance;
});

// 同期的なエクスポート用のプロキシ
const dbProxy = new Proxy({} as DatabaseWrapper, {
  get(target, prop) {
    if (!dbInstance) {
      throw new Error('Database not initialized. Please wait for initialization.');
    }
    return (dbInstance as any)[prop];
  }
});

// プロセス終了時にデータベースを保存
process.on('exit', () => {
  if (dbInstance) {
    dbInstance.close();
  }
});

process.on('SIGINT', () => {
  if (dbInstance) {
    dbInstance.close();
  }
  process.exit(0);
});

// 初期化を待つための関数をエクスポート
export async function waitForDb(): Promise<DatabaseWrapper> {
  return dbPromise;
}

export default dbProxy;
