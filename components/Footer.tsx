
import React from 'react';

const Footer: React.FC = () => {
  return (
      <footer className="bg-brand-dark text-brand-glaze mt-12 md:mt-16">
        <div className="container mx-auto px-4 py-6 text-center">
          <p>&copy; {new Date().getFullYear()} Làng Gốm Mỹ Thiện. Được tạo bởi AI.</p>
          <p className="text-sm opacity-75 mt-1">Một sản phẩm demo thể hiện khả năng của Gemini API.</p>
        </div>
      </footer>
  );
};

export default Footer;
