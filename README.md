# CRMシステム

顧客情報と営業活動履歴を一元管理するCRMシステムです。

## 技術スタック

- **フロントエンド**: React 18 + TypeScript + Vite + shadcn/ui + Tailwind CSS
- **バックエンド**: Node.js + Express + TypeScript
- **データベース**: SQLite (WALモード)
- **認証**: JWT (bcrypt)

## プロジェクト構造

```
CRM/
├── frontend/     # Reactフロントエンド
├── backend/      # Express バックエンド
├── shared/       # 共通型定義
└── package.json  # モノレポ設定
```

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. データベース初期化

```bash
npm run migrate
npm run seed
```

### 3. 環境変数の設定

`backend/.env.example`を`backend/.env`にコピーして設定してください。
`frontend/.env.example`を`frontend/.env.local`にコピーして設定してください。

### 4. 開発サーバーの起動

```bash
npm run dev
```

- フロントエンド: http://localhost:5173
- バックエンド: http://localhost:3000

## デフォルトログイン情報

- **ユーザー名**: admin
- **パスワード**: admin123

## 主要機能

- 顧客管理（法人情報、取引先担当者）
- 活動ログ管理（訪問、電話、メール記録）
- ネクストアクション管理
- ユーザー権限管理（管理者/一般ユーザー）
- ダッシュボード
- 監査ログ

## スクリプト

- `npm run dev` - フロントエンドとバックエンドを同時起動
- `npm run dev:frontend` - フロントエンドのみ起動
- `npm run dev:backend` - バックエンドのみ起動
- `npm run build` - 全体をビルド
- `npm run migrate` - データベースマイグレーション実行
- `npm run seed` - サンプルデータ投入

## ライセンス

私的利用
