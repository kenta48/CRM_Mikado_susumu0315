export function ActivitiesPage() {
  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="border-4 border-dashed border-gray-200 rounded-lg p-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            活動ログ
          </h2>
          <p className="text-lg text-gray-600 mb-4">
            この機能はPhase 2で実装予定です
          </p>
          <ul className="text-left max-w-md mx-auto text-gray-600 space-y-2">
            <li>✓ 活動ログの登録・編集・削除</li>
            <li>✓ タイムライン表示</li>
            <li>✓ ネクストアクション管理</li>
            <li>✓ フィルタリング</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
