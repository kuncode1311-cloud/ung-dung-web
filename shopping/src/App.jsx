import { useState } from 'react';
import ListProduct from './components/ListProduct';
import './App.css';

// Danh sách sản phẩm bán trong cửa hàng
const danhSachSanPham = [
  {
    id: 1,
    ten: 'Áo thun cotton',
    donGia: 150000,
    moTa: 'Chất liệu cotton thoáng mát, co giãn tốt',
    loai: 'Thời trang',
  },
  {
    id: 2,
    ten: 'Quần jean ống đứng',
    donGia: 350000,
    moTa: 'Vải denim bền đẹp, dễ phối đồ đi học',
    loai: 'Thời trang',
  },
  {
    id: 3,
    ten: 'Giày thể thao năng động',
    donGia: 520000,
    moTa: 'Đế êm nhẹ, phù hợp đi bộ và chạy bộ',
    loai: 'Giày dép',
  },
  {
    id: 4,
    ten: 'Balo laptop 15.6 inch',
    donGia: 420000,
    moTa: 'Chống sốc, chống thấm nước nhẹ, nhiều ngăn',
    loai: 'Phụ kiện',
  },
  {
    id: 5,
    ten: 'Tai nghe Bluetooth',
    donGia: 290000,
    moTa: 'Âm thanh rõ nét, pin nghe liên tục 8 giờ',
    loai: 'Công nghệ',
  },
  {
    id: 6,
    ten: 'Bình giữ nhiệt inox',
    donGia: 180000,
    moTa: 'Dung tích 500ml, giữ nóng lạnh đến 12 giờ',
    loai: 'Gia dụng',
  },
];

function App() {
  // Lưu tổng tiền và số lượng sản phẩm đã chọn
  const [tongTien, setTongTien] = useState(0);
  const [soSanPham, setSoSanPham] = useState(0);

  // Hàm chạy mỗi khi người dùng kích chuột vào 1 sản phẩm bất kỳ
  function chonSanPham(donGia) {
    setTongTien((tienCu) => tienCu + donGia);
    setSoSanPham((soCu) => soCu + 1);
  }

  // Hàm đặt lại tổng tiền về 0
  function datLai() {
    setTongTien(0);
    setSoSanPham(0);
  }

  return (
    <main className="cua-hang">
      <h1>Danh sách Sản phẩm</h1>
      <p className="huong-dan">Kích chuột vào sản phẩm bất kỳ để cộng tiền vào nút bên dưới</p>

      {/* Nút lệnh hiển thị tổng số tiền các sản phẩm đã chọn */}
      <div className="thanh-tong">
        <button type="button" className="nut-tong-tien">
          Tổng tiền đã chọn ({soSanPham} SP): {tongTien.toLocaleString('vi-VN')} VNĐ
        </button>

        <button type="button" className="nut-dat-lai" onClick={datLai}>
          Đặt lại
        </button>
      </div>

      {/* Duyệt danh sách sản phẩm và hiển thị bằng component ListProduct */}
      <div className="danh-sach">
        {danhSachSanPham.map((sp) => (
          <ListProduct
            key={sp.id}
            ten={sp.ten}
            donGia={sp.donGia}
            moTa={sp.moTa}
            loai={sp.loai}
            onChon={() => chonSanPham(sp.donGia)}
          />
        ))}
      </div>

      <footer className="chan-trang">
        <p>
          <strong>Sinh viên thực hiện:</strong> Lê Minh Trí — <strong>STT:</strong> 32
        </p>
      </footer>
    </main>
  );
}

export default App;
