import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { config } from './config/constants';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.middleware';
import { logger } from './utils/logger';

/**
 * Express アプリケーション設定
 */

const app = express();

// セキュリティヘッダー
app.use(helmet());

// CORS設定
app.use(cors({
  origin: config.CORS_ORIGIN,
  credentials: true,
}));

// ボディパーサー
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// クッキーパーサー
app.use(cookieParser());

// リクエストロギング
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
});

// ヘルスチェック
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// APIルート
app.use('/api', routes);

// 404ハンドラー
app.use(notFoundHandler);

// エラーハンドラー
app.use(errorHandler);

export default app;
