# Portfolio Hoàng Thanh Hằng — 25040069

Website tĩnh, có thể triển khai trực tiếp bằng GitHub Pages.

## Chạy thử

```bash
python -m http.server 8080
```

Mở `http://localhost:8080`.

## Deploy GitHub Pages

1. Đẩy toàn bộ thư mục này lên nhánh `main`.
2. Vào **Settings → Pages**.
3. Chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
4. Lưu và chờ GitHub tạo đường dẫn.

Không cần build, không phụ thuộc framework hoặc CDN.


## Bản 2.2 — sửa font tiếng Việt
- Loại bỏ phụ thuộc vào font Noto cài cục bộ.
- Dùng bộ font hệ thống hỗ trợ đầy đủ tiếng Việt.
- Chuẩn hóa toàn bộ HTML về UTF-8 NFC.
- Khóa ngắt từ cho tên riêng, menu và tiêu đề.
