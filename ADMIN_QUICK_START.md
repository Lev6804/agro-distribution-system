# ✅ Hướng Dẫn Cài Đặt & Sử Dụng Hệ Thống Admin

## 🚀 Khởi Động Nhanh

### 1️⃣ **Yêu Cầu**
- ✅ Node.js v14+
- ✅ npm hoặc yarn
- ✅ Database MySQL
- ✅ Server đang chạy trên port 3000

### 2️⃣ **Cài Đặt Dependencies**
```bash
npm install
```

### 3️⃣ **Cấu Hình Environment**
```bash
# .env file
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=agro_db
JWT_SECRET=your_secret_key
CORS_ORIGIN=http://localhost:3000
```

### 4️⃣ **Khởi Chạy Server**
```bash
# Development
npm run dev

# Production
npm start
```

---

## 📍 Danh Sách URL Admin

| Trang | URL | Chức Năng |
|------|-----|----------|
| **Dashboard** | `/admin/dashboard` | Tổng quan hệ thống |
| **Tài Khoản** | `/admin/users` | Danh sách tài khoản |
| **Tạo Tài Khoản** | `/admin/users/create` | Tạo tài khoản mới |
| **Chỉnh Sửa** | `/admin/users/edit/:id` | Chỉnh sửa tài khoản |
| **Phân Quyền** | `/admin/roles` | Quản lý quyền hạn |
| **Cài Đặt** | `/admin/settings` | Cài đặt hệ thống |

---

## 🔑 Tài Khoản Demo

```
Email:    admin@example.com
Password: 12345678
Role:     Admin (ID: 1)
```

---

## 💚 Các Tính Năng Chính

### ✨ Màu Chủ Đạo
```
Màu xanh lá: #33CC00 🌱
(Liên quan đến sinh học/nông nghiệp)
```

### 📊 Dashboard
- 📈 4 thẻ thống kê (tổng, hoạt động, khóa, admin)
- 📋 Bảng 10 tài khoản gần nhất
- 🔍 Tìm kiếm nhanh

### 👥 Quản Lý Tài Khoản
- ➕ Tạo tài khoản (gửi mật khẩu qua email)
- ✏️ Chỉnh sửa thông tin đầy đủ
- 🔒 Khóa/Mở khóa tài khoản
- 👨‍💼 Thay đổi quyền (Admin/User)
- 🔍 Lọc theo email, tên, số điện thoại, quyền, trạng thái

### 🔐 Phân Quyền
- 📋 Danh sách vai trò
- 🎖️ Bảng quyền hạn chi tiết
- ✏️ Tạo/Chỉnh sửa vai trò mới

### ⚙️ Cài Đặt
- 👤 Cập nhật thông tin cá nhân
- 🔐 Đổi mật khẩu (an toàn)
- 🚪 Đăng xuất từ thiết bị khác
- 📊 Xem thông tin phiên

---

## 📁 File Được Tạo/Sửa

### Giao Diện (Views)
```
✅ src/view/admin/
   ├── layout.ejs              (Layout chính)
   ├── dashboard.ejs           (Dashboard - 173 dòng)
   ├── users.ejs               (Danh sách + Modal)
   ├── create-user.ejs         (Form tạo)
   ├── edit-user.ejs           (Form sửa)
   ├── roles.ejs               (Quản lý quyền)
   └── settings.ejs            (Cài đặt)
```

### CSS
```
✅ src/public/css/pages/admin/
   └── admin.css               (Styling 700+ dòng)
      - Màu #33CC00 chủ đạo
      - Responsive design
      - Dark mode
      - Modal, Badge, Table styles
```

### JavaScript
```
✅ src/public/js/pages/admin/
   └── user.js                 (AdminUserManager class)
      - API methods
      - UI handlers
      - Alerts & modals
```

### Routes
```
✅ src/modules/users/
   ├── admin.page.routes.js    (Page routes admin)
   └── user.page.routes.js     (Cập nhật)

✅ routes/
   └── index.js                (Đăng ký routes)
```

---

## 🔗 Middleware & Bảo Mật

### Admin Guard
```javascript
const adminGuard = [
  verifyAccessToken,      // Kiểm tra token
  authorizeRoles([1]),    // Kiểm tra Admin (role_id = 1)
  (req, res, next) => {
    res.locals.user = req.user;
    next();
  }
];
```

### Áp Dụng Cho
- ✅ Tất cả trang `/admin/*`
- ✅ Tất cả API `/api/users`

---

## 📡 API Tương Tác

### Endpoints Được Sử Dụng
```
GET    /api/users              Lấy danh sách
POST   /api/users              Tạo mới
PUT    /api/users/:id          Cập nhật
PATCH  /api/users/:id/lock     Khóa/Mở
PATCH  /api/users/:id/role     Đổi quyền
POST   /api/auth/logout        Đăng xuất
POST   /api/auth/change-password Đổi mật khẩu
```

---

## 🎯 Workflow Ví Dụ

### Tạo Tài Khoản Mới
1. Truy cập `/admin/users`
2. Click "+ Tạo tài khoản"
3. Điền form:
   - Email: john@example.com *
   - Tên: John Doe
   - Số điện thoại: 0912345678
   - Giới tính: Nam
   - Quyền: User *
4. Submit
5. ✅ Email được gửi với mật khẩu tự động

### Chỉnh Sửa Tài Khoản
1. Truy cập `/admin/users`
2. Click icon ✏️
3. Modal mở → Sửa thông tin
4. Có thể đổi quyền (Admin/User)
5. Click "Lưu"
6. ✅ Tài khoản được cập nhật

### Khóa/Mở Khóa
1. Truy cập `/admin/users`
2. Click icon 🔒 (khóa) hoặc 🔓 (mở)
3. Xác nhận
4. ✅ Trạng thái được cập nhật

### Quản Lý Quyền
1. Truy cập `/admin/roles`
2. Xem danh sách vai trò
3. Xem bảng quyền hạn chi tiết
4. Admin > User khi cần thiết

### Cài Đặt Cá Nhân
1. Truy cập `/admin/settings`
2. Cập nhật thông tin tài khoản
3. Đổi mật khẩu (cần mật khẩu cũ)
4. Xem thông tin phiên

---

## 🎨 Customization

### Thay Đổi Màu Chủ Đạo
Edit `src/public/css/pages/admin/admin.css`:
```css
:root {
  --primary-green: #33CC00;    /* Màu xanh chính */
  --dark-green: #2d9f2c;
  --light-green: #66ff33;
  --bg-dark: #0f172a;
  --text-primary: #ffffff;
  --text-secondary: #b0b8cc;
}
```

### Thêm Tính Năng
1. Tạo file view: `src/view/admin/new-page.ejs`
2. Thêm route: `src/modules/users/admin.page.routes.js`
3. Thêm CSS: `src/public/css/pages/admin/admin.css`
4. Thêm JS: `src/public/js/pages/admin/user.js`

---

## 📱 Responsive Design

### Breakpoints
```css
/* Desktop >= 768px */
- Sidebar hiển thị bình thường
- Layout 2 cột nếu cần

/* Tablet < 768px */
- Sidebar collapse
- Layout 1 cột
- Font size nhỏ hơn

/* Mobile < 480px */
- Sidebar ẩn
- Font size nhỏ
- Modal full width
- Buttons compact
```

---

## 🐛 Xử Lý Sự Cố

| Vấn Đề | Giải Pháp |
|--------|---------|
| **Trang không tải** | ✅ Kiểm tra token, login lại |
| **Bảng không hiển thị** | ✅ Clear cache, F5 reload |
| **Đăng xuất không hoạt động** | ✅ Xóa localStorage, sessionStorage |
| **Modal không mở** | ✅ Kiểm tra console.log |
| **Khóa tài khoản thất bại** | ✅ Kiểm tra quyền API |
| **Email không gửi** | ✅ Kiểm tra cấu hình mail service |
| **CSS không áp dụng** | ✅ Kiểm tra đường dẫn file |

---

## 📊 Thống Kê Dự Kiến

```
Tổng số tài khoản:    Auto-count từ DB
Tài khoản hoạt động:  is_locked = false
Tài khoản bị khóa:    is_locked = true
Quản trị viên:        role_id = 1
```

---

## 🚨 Bảo Mật

### ✅ Đã Triển Khai
- JWT Token Authentication
- Role-based Access Control (RBAC)
- Rate Limiting
- CORS Protection
- Helmet Security Headers
- Password Hashing (bcryptjs)

### ⚠️ Lưu Ý
- Không bao giờ chia sẻ token
- Đổi mật khẩu định kỳ
- Chỉ Admin mới quản lý tài khoản
- Kiểm tra log hoạt động thường xuyên

---

## 📞 Hỗ Trợ & Liên Hệ

| Chủ Đề | Hành Động |
|--------|----------|
| **Lỗi kỹ thuật** | Xem console.log, Network tab |
| **Cấu hình** | Kiểm tra .env file |
| **Database** | Kiểm tra kết nối MySQL |
| **API** | Test bằng Postman |
| **UI/UX** | Kiểm tra CSS, browser cache |

---

## 🎓 Tài Liệu Thêm

- 📖 [ADMIN_SYSTEM.md](./ADMIN_SYSTEM.md) - Tài liệu chi tiết
- 🔐 [LOGIN_QUICK_REFERENCE.md](./LOGIN_QUICK_REFERENCE.md) - Tham khảo nhanh
- 📋 [LOGIN_DOCUMENTATION.md](./LOGIN_DOCUMENTATION.md) - Tài liệu đăng nhập

---

## ✨ Phiên Bản

**Version**: 1.0.0  
**Release**: Tháng 5, 2026  
**Status**: ✅ Hoàn thành  
**Theme Color**: #33CC00 🌱

---

## 🎉 Hoàn Thành!

Hệ thống Admin đã sẵn sàng với:
- ✅ 6 trang admin chính
- ✅ 700+ dòng CSS với màu #33CC00
- ✅ CRUD đầy đủ cho tài khoản
- ✅ Phân quyền & quản lý vai trò
- ✅ Cài đặt hệ thống & bảo mật
- ✅ Responsive design
- ✅ Modal dialogs & alerts
- ✅ Tìm kiếm & lọc nâng cao

Bắt đầu sử dụng ngay tại: **http://localhost:3000/admin/dashboard** 🚀
