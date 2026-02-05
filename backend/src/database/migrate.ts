import fs from 'fs';
import path from 'path';
import { waitForDb } from './connection';

/**
 * データベースマイグレーションを実行
 */
async function runMigrations() {
  console.log('Starting database migration...');

  // データベース初期化を待つ
  const db = await waitForDb();

  // スキーマファイルを読み込んで実行
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf8');

  try {
    // トランザクション内でスキーマを実行
    db.exec(schema);
    console.log('✓ Schema created successfully');

    // マイグレーションディレクトリ内のSQLファイルを実行
    const migrationsDir = path.join(__dirname, 'migrations');

    if (fs.existsSync(migrationsDir)) {
      const migrationFiles = fs.readdirSync(migrationsDir)
        .filter(file => file.endsWith('.sql'))
        .sort();

      if (migrationFiles.length > 0) {
        console.log(`Found ${migrationFiles.length} migration files`);

        for (const file of migrationFiles) {
          const filePath = path.join(migrationsDir, file);
          const sql = fs.readFileSync(filePath, 'utf8');

          try {
            db.exec(sql);
            console.log(`✓ Migration applied: ${file}`);
          } catch (error: any) {
            console.error(`✗ Error applying migration ${file}:`, error.message);
          }
        }
      }
    }

    console.log('Migration completed successfully!');
  } catch (error: any) {
    console.error('Migration failed:', error.message);
    process.exit(1);
  }
}

// マイグレーション実行
if (require.main === module) {
  runMigrations().then(() => process.exit(0));
}

export default runMigrations;
