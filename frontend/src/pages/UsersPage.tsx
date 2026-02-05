export function UsersPage() {
  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="border-4 border-dashed border-gray-200 rounded-lg p-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ユーザー管理
          </h2>
          <p className="text-lg text-gray-600 mb-4">
            この機能はPhase 3で実装予定です
          </p>
          <ul className="text-left max-w-md mx-auto text-gray-600 space-y-2">
            <li>✓ ユーザーの登録・編集・削除</li>
            <li>✓ ロール変更</li>
            <li>✓ ユーザー有効化/無効化</li>
            <li>✓ パスワードリセット</li>
          </ul>
          <p className="mt-4 text-sm text-gray-500">※管理者のみアクセス可能</p>
        </div>
      </div>
    </div>
  );
}
