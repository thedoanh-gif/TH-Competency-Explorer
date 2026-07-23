# Changelog

## V2.3.2
- Sửa lỗi JavaScript khiến danh mục Phòng ban và các chỉ số không render.
- Nguyên nhân: `renderHome()` gọi hàm `setHash()` chưa được định nghĩa.
- Thêm cache-busting cho CSS/JS để GitHub Pages tải đúng bản mới.
- Giữ nguyên luồng:
  1. Chọn Phòng ban.
  2. Tự cuộn xuống danh sách Vị trí.
  3. Chọn Vị trí để mở Trang chi tiết.
