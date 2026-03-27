import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-indigo-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-white font-bold text-xl">
              Nhà Sách
            </Link>
            <div className="hidden md:block ml-10 flex items-baseline space-x-4">
              <Link to="/" className="text-white hover:bg-indigo-500 px-3 py-2 rounded-md font-medium">
                Trang Chủ
              </Link>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <span className="text-white font-medium">Xin chào, {user.name}</span>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="text-white bg-indigo-700 hover:bg-indigo-800 px-3 py-2 rounded-md font-medium">
                      Quản Trị
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="text-white bg-red-600 hover:bg-red-700 px-3 py-2 rounded-md font-medium cursor-pointer"
                  >
                    Đăng Xuất
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-300 hover:text-white px-3 py-2 rounded-md font-medium cursor-pointer">
                    Đăng Nhập
                  </Link>
                  <Link to="/register" className="text-gray-300 bg-indigo-700 hover:text-white px-3 py-2 rounded-md font-medium cursor-pointer">
                    Đăng Ký
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
