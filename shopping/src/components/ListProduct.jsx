// Component con: hiển thị thông tin 1 sản phẩm và nhận dữ liệu qua props
function ListProduct(props) {
  return (
    // Khi kích chuột vào thẻ sản phẩm, gọi hàm onChon do App.jsx truyền xuống
    <div className="card" onClick={props.onChon}>
      <h2>{props.ten}</h2>

      <p>
        <strong>Đơn giá:</strong> {props.donGia.toLocaleString('vi-VN')} VNĐ
      </p>

      <p>
        <strong>Mô tả:</strong> {props.moTa}
      </p>

      <p>
        <strong>Loại sản phẩm:</strong> {props.loai}
      </p>
    </div>
  );
}

export default ListProduct;
