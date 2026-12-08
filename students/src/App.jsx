import StudentCard from './components/StudentCard';

function App() {
  return (
    <main>
      <h1>Danh sách Sinh viên</h1>

      <StudentCard
        name="Nguyễn Ngọc Linh"
        major="Kỹ thuật Phần mềm"
        email="linh.nn@sv.edu.vn"
        phone="0901 234 501"
      />

      <StudentCard
        name="Trần Hoàng Minh"
        major="Khoa học Máy tính"
        email="minh.th@sv.edu.vn"
        phone="0901 234 502"
      />

      <StudentCard
        name="Lê Minh Trí"
        major="Kỹ thuật Phần mềm"
        email="tri.lm@sv.edu.vn"
        phone="0901 234 503"
      />

      <StudentCard
        name="Phạm Thu Hà"
        major="Hệ thống Thông tin"
        email="ha.pt@sv.edu.vn"
        phone="0901 234 504"
      />

      <StudentCard
        name="Võ Quốc Bảo"
        major="An toàn Thông tin"
        email="bao.vq@sv.edu.vn"
        phone="0901 234 505"
      />

      <StudentCard
        name="Đặng Thùy Dương"
        major="Khoa học Dữ liệu"
        email="duong.dt@sv.edu.vn"
        phone="0901 234 506"
      />

      <StudentCard
        name="Bùi Anh Tuấn"
        major="Trí tuệ Nhân tạo"
        email="tuan.ba@sv.edu.vn"
        phone="0901 234 507"
      />

      <StudentCard
        name="Hoàng Gia Huy"
        major="Mạng máy tính và Truyền thông"
        email="huy.hg@sv.edu.vn"
        phone="0901 234 508"
      />

      <StudentCard
        name="Đỗ Khánh Linh"
        major="Thiết kế Đồ họa"
        email="linh.dk@sv.edu.vn"
        phone="0901 234 509"
      />

      <StudentCard
        name="Ngô Thanh Tùng"
        major="Công nghệ Thông tin"
        email="tung.nt@sv.edu.vn"
        phone="0901 234 510"
      />
    </main>
  );
}

export default App;
