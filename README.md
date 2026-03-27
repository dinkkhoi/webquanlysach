# Website Quản Lý Sách

Ứng dụng quản lý sách fullstack sử dụng MERN Stack (MongoDB, Express, React, Node.js) với Tailwind CSS.

## Cấu trúc dự án

```
WEBQUANLYSACH/
├── backend/     # Node.js + Express API
└── frontend/    # React (Vite) + Tailwind CSS
```

## Tính năng chính
- Xác thực người dùng (JWT): Đăng ký / Đăng nhập / Đăng xuất
- Phân quyền: Admin và User
- Quản lý sách: Thêm / Sửa / Xóa / Xem
- Tìm kiếm & Lọc theo tên, tác giả, thể loại
- Đánh giá & Bình luận sách
- Tải ảnh bìa sách (Multer)
- Phân trang (Pagination)
- Bảng quản trị Admin

## Cài đặt & Chạy

### Yêu cầu
- Node.js v18+
- MongoDB (local hoặc Atlas)

### Backend
```bash
cd backend
npm install
# Tạo file .env với nội dung:
# PORT=5000
# MONGO_URI=mongodb://127.0.0.1:27017/webquanlysach
# JWT_SECRET=supersecret12345
# JWT_EXPIRE=30d
npm run dev
```

### Thêm dữ liệu mẫu
```bash
cd backend
node seeder.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Truy cập: http://localhost:5173

### Tài khoản mẫu
- Admin: `admin@book.com` / `123456`
- User: `user@book.com` / `123456`
