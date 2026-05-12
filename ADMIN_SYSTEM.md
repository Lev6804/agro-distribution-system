# 📊 Hệ Thống Quản Trị Admin

## Tổng Quan
Hệ thống quản trị admin (Admin Management System) được tạo với các tính năng hoàn chỉnh để quản lý người dùng, phân quyền, và cài đặt hệ thống. Thiết kế sử dụng màu chủ đạo **#33CC00** (xanh lá liên quan đến sinh học/nông nghiệp).

---

## 🎨 Thiết Kế Giao Diện

### Cấu Trúc Layout
- **Sidebar (250px)**: Menu điều hướng bên trái với các mục chính
- **Header**: Thanh tiêu đề với breadcrumb, thông báo, và thông tin người dùng
- **Content**: Khu vực nội dung chính cho từng trang
- **Responsive**: Tự động điều chỉnh cho các thiết bị di động

### Màu Sắc
```css
--primary-green: #33CC00    /* Màu xanh chính */
--dark-green: #2d9f2c      /* Xanh tối */
--light-green: #66ff33     /* Xanh nhạt */
--bg-dark: #0f172a         /* Nền tối */
--text-primary: #ffffff    /* Chữ trắng */
--text-secondary: #b0b8cc  /* Chữ xám */
```

---

## 📄 Các Trang Admin

### 1. **Dashboard** (`/admin/dashboard`)
**Mô tả**: Trang tổng quan hệ thống

**Chức năng**:
- 📊 Hiển thị 4 thẻ thống kê:
  - Tổng tài khoản
  - Tài khoản hoạt động
  - Tài khoản bị khóa
  - Quản trị viên
- 📋 Danh sách 10 tài khoản gần nhất
- 🔍 Tìm kiếm tài khoản nhanh

**File**: `src/view/admin/dashboard.ejs`

---

### 2. **Quản Lý Tài Khoản** (`/admin/users`)
**Mô tả**: Quản lý toàn bộ tài khoản người dùng

**Chức năng**:
- ✅ Xem danh sách tất cả tài khoản
- ➕ Tạo tài khoản mới
- ✏️ Chỉnh sửa thông tin tài khoản:
  - Email (chỉ đọc)
  - Tên đầy đủ
  - Số điện thoại
  - Giới tính
  - Địa chỉ
  - Ngày sinh
  - Quyền/Vai trò
- 🔒 Khóa/Mở khóa tài khoản
- 🔍 Tìm kiếm và lọc:
  - Theo email/tên/số điện thoại
  - Theo quyền (Admin/User)
  - Theo trạng thái (Hoạt động/Bị khóa)

**File**: `src/view/admin/users.ejs`

**Sub-pages**:
- **Tạo tài khoản** (`/admin/users/create`): `src/view/admin/create-user.ejs`
- **Chỉnh sửa tài khoản** (`/admin/users/edit/:id`): `src/view/admin/edit-user.ejs`

---

### 3. **Phân Quyền** (`/admin/roles`)
**Mô tả**: Quản lý vai trò và quyền hạn

**Chức năng**:
- 👥 Hiển thị danh sách vai trò:
  - Vai trò (Admin, User)
  - Mô tả
  - Số người dùng
  - Ngày tạo
- ✏️ Tạo/Chỉnh sửa vai trò
- 📋 Hiển thị bảng quyền hạn:
  - `users.view`: Xem danh sách tài khoản
  - `users.create`: Tạo tài khoản
  - `users.edit`: Chỉnh sửa tài khoản
  - `users.lock`: Khóa/mở khóa
  - `users.delete`: Xóa tài khoản
  - `roles.manage`: Quản lý vai trò
  - `products.manage`: Quản lý sản phẩm
  - `orders.view`: Xem đơn hàng
  - `profile.edit`: Chỉnh sửa thông tin cá nhân

**File**: `src/view/admin/roles.ejs`

---

### 4. **Cài Đặt Hệ Thống** (`/admin/settings`)
**Mô tả**: Quản lý thông tin tài khoản admin và cấu hình hệ thống

**Chức năng**:

#### A. Thông Tin Tài Khoản
- Email (chỉ đọc)
- Tên đầy đủ
- Số điện thoại
- Địa chỉ
- Nút cập nhật thông tin

#### B. Bảo Mật
- 🔐 Đổi mật khẩu:
  - Mật khẩu hiện tại
  - Mật khẩu mới
  - Xác nhận mật khẩu mới
  - Kiểm tra độ dài tối thiểu 6 ký tự
- 🚪 Đăng xuất tất cả thiết bị
- Xem các phiên đăng nhập khác

#### C. Cài Đặt Hệ Thống
- 🔄 Đồng bộ dữ liệu
- 💾 Tạo bản sao lưu
- 📋 Xem nhật ký hoạt động
- 📊 Xem thống kê

#### D. Thông Tin Phiên
- Thời gian đăng nhập
- IP địa chỉ
- Trình duyệt
- Hệ điều hành

**File**: `src/view/admin/settings.ejs`

---

## 🔀 Điều Hướng

### Menu Sidebar
```
🌱 AGRO (Logo)
├── 📊 Dashboard
├── 👤 Quản lý tài khoản
├── 🔐 Phân quyền
└── ⚙️ Cài đặt
```

---

## 🔐 Bảo Mật & Quyền

### Kiểm Tra Quyền
- Tất cả các trang admin yêu cầu:
  - ✅ Xác thực token (verifyAccessToken)
  - ✅ Quyền Admin (authorizeRoles([1]))

### Middleware Sử Dụng
```javascript
const adminGuard = [
  verifyAccessToken,
  authorizeRoles([1]),
  (req, res, next) => {
    res.locals.user = req.user;
    next();
  }
];
```

---

## 📡 API Endpoints Được Sử Dụng

| Method | Endpoint | Mô Tả |
|--------|----------|-------|
| GET | `/api/users` | Lấy danh sách tất cả tài khoản |
| POST | `/api/users` | Tạo tài khoản mới |
| PUT | `/api/users/:id` | Cập nhật thông tin tài khoản |
| PATCH | `/api/users/:id/lock` | Khóa/mở khóa tài khoản |
| PATCH | `/api/users/:id/role` | Cập nhật quyền tài khoản |
| POST | `/api/auth/logout` | Đăng xuất |
| POST | `/api/auth/change-password` | Đổi mật khẩu |

---

## 📁 Cấu Trúc File

```
src/
├── view/
│   └── admin/
│       ├── layout.ejs           # Layout chính
│       ├── dashboard.ejs        # Dashboard
│       ├── users.ejs            # Danh sách tài khoản
│       ├── create-user.ejs      # Tạo tài khoản
│       ├── edit-user.ejs        # Chỉnh sửa tài khoản
│       ├── roles.ejs            # Phân quyền
│       └── settings.ejs         # Cài đặt
│
├── public/
│   ├── css/pages/admin/
│   │   └── admin.css            # Styling (với màu #33CC00)
│   └── js/pages/admin/
│       └── user.js              # JavaScript cho admin panel
│
└── modules/users/
    ├── user.routes.js           # API routes
    ├── user.page.routes.js      # Page routes cho user
    └── admin.page.routes.js     # Page routes cho admin
```

---

## 🎯 Các Tính Năng Chính

### ✨ Dashboard
- 📊 Thẻ thống kê động (tính toán từ dữ liệu thực)
- 🔍 Tìm kiếm tài khoản trong bảng
- 📋 Danh sách tài khoản gần nhất

### 👥 Quản Lý Tài Khoản
- ✅ CRUD (Create, Read, Update, Delete)
- 🔒 Khóa/Mở khóa tài khoản
- 🔑 Thay đổi quyền tài khoản
- 🔍 Tìm kiếm & Lọc nâng cao:
  - Email
  - Tên đầy đủ
  - Số điện thoại
  - Quyền/Vai trò
  - Trạng thái

### 🔐 Phân Quyền
- 📋 Danh sách vai trò
- 🎖️ Hiển thị quyền hạn chi tiết
- ✏️ Tạo/Chỉnh sửa vai trò
- 👥 Hiển thị số người dùng per role

### ⚙️ Cài Đặt
- 👤 Quản lý thông tin cá nhân
- 🔐 Đổi mật khẩu với kiểm tra an toàn
- 🚪 Đăng xuất khỏi các thiết bị khác
- 📊 Thông tin phiên đăng nhập

---

## 🚀 Cách Sử Dụng

### 1. Đăng Nhập
```
URL: http://localhost:3000/auth/login
Email: admin@example.com
```

### 2. Truy Cập Admin
```
Dashboard: http://localhost:3000/admin/dashboard
Users: http://localhost:3000/admin/users
Roles: http://localhost:3000/admin/roles
Settings: http://localhost:3000/admin/settings
```

### 3. Tạo Tài Khoản
1. Vào `/admin/users`
2. Click nút "+ Tạo tài khoản"
3. Điền form
4. Submit → Mật khẩu được tạo tự động và gửi email

### 4. Chỉnh Sửa Tài Khoản
1. Vào `/admin/users`
2. Click icon ✏️ trên hàng tài khoản
3. Modal mở lên → Chỉnh sửa thông tin
4. Click "Lưu"

### 5. Khóa/Mở Khóa
1. Vào `/admin/users`
2. Click icon 🔒/🔓
3. Xác nhận → Cập nhật trạng thái

---

## 🎨 Tùy Chỉnh CSS

File CSS chính: `src/public/css/pages/admin/admin.css`

### Thay Đổi Màu Chủ Đạo
```css
:root {
  --primary-green: #33CC00;    /* Thay đổi màu này */
  --dark-green: #2d9f2c;
  --light-green: #66ff33;
  --bg-dark: #0f172a;
  --text-primary: #ffffff;
}
```

### Responsive Design
- 📱 Mobile (< 480px)
- 📱 Tablet (< 768px)
- 🖥️ Desktop (>= 768px)

---

## ⚡ JavaScript Handlers

### Admin Manager Class
```javascript
class AdminUserManager {
  // API Methods
  fetchUsers()          // Lấy danh sách
  createUser()          // Tạo mới
  updateUser()          // Cập nhật
  toggleLockUser()      // Khóa/Mở
  updateUserRole()      // Đổi quyền
  
  // UI Methods
  openModal()           // Mở dialog
  closeModal()          // Đóng dialog
  showAlert()           // Hiển thị thông báo
}
```

---

## 🐛 Troubleshooting

### Lỗi 401 Unauthorized
- ✅ Kiểm tra token lưu trong localStorage
- ✅ Đảm bảo Admin token hợp lệ
- ✅ Đăng xuất và đăng nhập lại

### Tài Khoản Không Tải
- ✅ Kiểm tra API `/api/users` 
- ✅ Xem console.log để xem lỗi
- ✅ Kiểm tra quyền của token (role_id = 1)

### CSS Không Áp Dụng
- ✅ Kiểm tra đường dẫn: `/css/pages/admin/admin.css`
- ✅ Clear cache trình duyệt (Ctrl+Shift+Delete)
- ✅ Kiểm tra link trong layout.ejs

---

## 📝 Lưu Ý

1. **Mật khẩu Tự Động**: Khi tạo tài khoản, mật khẩu được tạo tự động (8 chữ số) và gửi email
2. **Email Không Đổi**: Email là định danh duy nhất và không thể chỉnh sửa
3. **Admin Mặc Định**: Hệ thống có ít nhất 1 Admin không thể xóa
4. **Quyền Hạn**: Chỉ Admin mới có quyền truy cập tất cả chức năng quản lý

---

## 🎓 Hệ Thống Quyền Chi Tiết

### Role: Admin (ID: 1)
- ✅ Xem/Tạo/Sửa/Khóa tài khoản
- ✅ Quản lý vai trò
- ✅ Quản lý sản phẩm
- ✅ Xem tất cả báo cáo

### Role: User (ID: 2)
- ✅ Xem đơn hàng
- ✅ Chỉnh sửa thông tin cá nhân
- ❌ Quản lý tài khoản khác
- ❌ Quản lý hệ thống

---

## 📞 Hỗ Trợ
Nếu gặp vấn đề, vui lòng kiểm tra:
1. Logs trong console.log
2. Network tab trong DevTools
3. Xác thực token và quyền
4. Trạng thái backend API

---

**Phiên bản**: 1.0.0  
**Cập nhật**: Tháng 5, 2026  
**Màu chủ đạo**: #33CC00 🌱
