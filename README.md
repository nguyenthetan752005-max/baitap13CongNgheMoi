# Backend Trung tâm Đào tạo Tin học

Ứng dụng Backend xây dựng bằng **Node.js** và **Express** cung cấp thông tin về trung tâm đào tạo tin học và danh sách các khóa học.

## Cài đặt và chạy local

```bash
npm install
npm start
```

Server chạy mặc định tại `http://localhost:3000` (hoặc biến môi trường `PORT` khi triển khai lên Render).

## Danh sách API

1. **Kiểm tra trạng thái Server**
   - `GET /health`
2. **Lấy thông tin trung tâm**
   - `GET /api/center`
3. **Hiển thị danh sách khóa học**
   - `GET /api/courses` — Trả về toàn bộ danh sách khóa học
   - `GET /api/courses?status=true` — Chỉ hiển thị các khóa học đang mở
4. **Xem chi tiết khóa học**
   - `GET /api/courses/:id` — Trả về chi tiết khóa học theo mã `id` (trả về `404` nếu không tồn tại)
5. **Tìm kiếm khóa học**
   - `GET /api/courses/search?name=React` — Tìm kiếm theo tên khóa học, không phân biệt chữ hoa/thường

## Hướng dẫn đưa lên GitHub và triển khai lên Render

1. Tạo repository mới trên GitHub và đẩy mã nguồn:
   ```bash
   git remote add origin <URL_REPO_GITHUB>
   git branch -M main
   git push -u origin main
   ```
2. Đăng nhập [Render](https://render.com/), chọn **New +** -> **Web Service**.
3. Kết nối repository GitHub vừa tạo:
   - **Environment / Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Nhấn **Create Web Service** và kiểm tra các API qua đường dẫn Render cung cấp.
