
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import AdminLoginModal from './AdminLoginModal';

const Header: React.FC = () => {
  const { isLoggedIn, logout } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="bg-brand-clay shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-left">
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Làng Gốm Mỹ Thiện
            </h1>
            <p className="text-sm text-brand-glaze mt-1 hidden sm:block">Nét đẹp văn hóa đất Quảng</p>
          </div>
          <div>
            {isLoggedIn ? (
              <button
                onClick={logout}
                className="bg-brand-accent hover:bg-opacity-90 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-300"
              >
                Đăng xuất
              </button>
            ) : (
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-brand-accent hover:bg-opacity-90 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-300"
              >
                Đăng nhập
              </button>
            )}
          </div>
        </div>
      </header>
      {!isLoggedIn && <AdminLoginModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </>
  );
};

export default Header;
