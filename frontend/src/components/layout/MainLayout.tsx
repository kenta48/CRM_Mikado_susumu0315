import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold text-gray-900">CRMシステム</h1>

              {/* ナビゲーションメニュー */}
              <div className="hidden md:flex space-x-4">
                <Link
                  to="/"
                  className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100"
                >
                  ダッシュボード
                </Link>
                <Link
                  to="/companies"
                  className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100"
                >
                  顧客管理
                </Link>
                <Link
                  to="/activities"
                  className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100"
                >
                  活動ログ
                </Link>
                {user?.role === 'admin' && (
                  <Link
                    to="/users"
                    className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100"
                  >
                    ユーザー管理
                  </Link>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                {user?.full_name} ({user?.role === 'admin' ? '管理者' : '一般ユーザー'})
              </span>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                ログアウト
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}
