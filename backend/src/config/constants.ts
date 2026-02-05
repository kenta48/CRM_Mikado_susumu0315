import dotenv from 'dotenv';

// 環境変数を読み込み
dotenv.config();

export const config = {
  // サーバー設定
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '3000', 10),

  // データベース設定
  DB_PATH: process.env.DB_PATH || './data/crm.db',

  // JWT設定
  JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key-please-change-in-production',
  JWT_ACCESS_EXPIRY: process.env.JWT_ACCESS_EXPIRY || '30m',
  JWT_REFRESH_EXPIRY: process.env.JWT_REFRESH_EXPIRY || '7d',

  // CORS設定
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',

  // ログ設定
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',

  // bcrypt設定
  BCRYPT_ROUNDS: 10,
};

// 開発環境かどうかを判定
export const isDevelopment = config.NODE_ENV === 'development';
export const isProduction = config.NODE_ENV === 'production';
