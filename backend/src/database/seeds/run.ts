import fs from 'fs';
import path from 'path';
import { waitForDb } from '../connection';
import bcrypt from 'bcrypt';

/**
 * シードデータを投入
 */
async function runSeeds() {
  console.log('Starting database seeding...');

  // データベース初期化を待つ
  const db = await waitForDb();

  try {
    // 管理者ユーザーが既に存在するか確認
    const existingAdmin = db.prepare('SELECT * FROM users WHERE username = ?').get('admin');

    if (existingAdmin) {
      console.log('Admin user already exists. Skipping seed.');
      return;
    }

    // 管理者ユーザーを作成
    const passwordHash = await bcrypt.hash('admin123', 10);

    const insertAdmin = db.prepare(`
      INSERT INTO users (username, email, password_hash, full_name, role, is_active)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    insertAdmin.run('admin', 'admin@crm.local', passwordHash, '管理者', 'admin', 1);
    console.log('✓ Admin user created (username: admin, password: admin123)');

    // 一般ユーザーを作成
    const userPasswordHash = await bcrypt.hash('user123', 10);

    const insertUser = db.prepare(`
      INSERT INTO users (username, email, password_hash, full_name, role, is_active)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    insertUser.run('user', 'user@crm.local', userPasswordHash, '一般ユーザー', 'user', 1);
    console.log('✓ General user created (username: user, password: user123)');

    // seedsディレクトリ内のSQLファイルを実行
    const seedsDir = path.join(__dirname);
    const seedFiles = fs.readdirSync(seedsDir)
      .filter(file => file.endsWith('.sql'))
      .sort();

    for (const file of seedFiles) {
      const filePath = path.join(seedsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');

      try {
        db.exec(sql);
        console.log(`✓ Seed applied: ${file}`);
      } catch (error: any) {
        console.error(`✗ Error applying seed ${file}:`, error.message);
      }
    }

    console.log('Seeding completed successfully!');
  } catch (error: any) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
}

// シード実行
if (require.main === module) {
  runSeeds().then(() => process.exit(0));
}

export default runSeeds;
