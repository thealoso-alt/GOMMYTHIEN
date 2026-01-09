
import React from 'react';

const Introduction: React.FC = () => {
  return (
    <section id="gioi-thieu" className="mb-12 md:mb-16">
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 bg-white rounded-lg shadow-lg p-8">
        <div className="lg:w-1/2">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-4">Câu chuyện Làng gốm</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Làng gốm Mỹ Thiện, tọa lạc tại tỉnh Quảng Ngãi, là một trong những làng nghề thủ công truyền thống lâu đời và nổi tiếng của Việt Nam. Với lịch sử hơn 200 năm, gốm Mỹ Thiện mang trong mình những giá trị văn hóa, nghệ thuật đặc sắc, được hun đúc từ đất sét địa phương và đôi bàn tay tài hoa của các nghệ nhân.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Sản phẩm gốm nơi đây không chỉ mộc mạc, gần gũi mà còn có độ bền cao, men gốm tự nhiên, thể hiện tâm hồn và cốt cách của người dân xứ Quảng.
          </p>
        </div>
        <div className="lg:w-1/2">
          <img 
            src="https://top5quangngai.com/wp-content/uploads/2024/10/lang-gom-my-thien.jpg" 
            alt="Làng gốm Mỹ Thiện" 
            className="rounded-lg shadow-md w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Introduction;
