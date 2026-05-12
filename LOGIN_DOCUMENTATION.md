# 📋 Hệ Thống Login - Agro Distribution System

## 📌 Tổng Quan

Hệ thống login hoàn chỉnh với frontend validation, API integration, token management, và role-based redirect cho Agro Distribution System.

---

## 🏗️ Kiến Trúc

### Frontend Stack
- **View**: EJS (Server-side rendering)
- **Styling**: Bootstrap 5 + Custom CSS (modern admin style)
- **Logic**: Vanilla JavaScript (no jQuery, no external frameworks)
- **Icons**: Bootstrap Icons 1.11.3

### Backend Integration
- **API Endpoint**: `POST /auth/login`
- **Request Format**: JSON
- **Response Format**: JSON với accessToken, userInfo, refreshToken (cookie)

### Security
- ✅ Access Token lưu trong localStorage
- ✅ Refresh Token lưu trong HTTP-only cookie (không thể access từ JS)
- ✅ Password không bao giờ lưu ở frontend
- ✅ HTML escape toàn bộ user input

---

## 📁 File Structure

```
src/
├── view/auth/
│   └── login.ejs                    # Template EJS (Modern responsive UI)
├── public/
│   ├── css/pages/auth/
│   │   └── login.css               # Styling (850+ lines, mobile-first)
│   └── js/pages/auth/
│       └── login.js                # Logic (500+ lines, production-ready)
```

---

## 🎨 UI/UX Features

### Responsive Design
- ✅ Desktop (2 column layout: branding + form)
- ✅ Tablet (responsive grid)
- ✅ Mobile (single column, optimized)
- ✅ Small mobile (<480px, fully optimized)

### Visual Features
- 🎭 Modern gradient background (purple theme)
- 🪟 Glass-morphism effect trên branding section
- ✨ Smooth fade-in animations
- 🎯 Interactive hover effects
- 🔄 Loading spinner on button
- 👁️ Password toggle with icon
- 📱 Mobile-optimized form layout
- 🌙 Dark mode support (CSS media query)

### Form Validation
```javascript
Email Validation:
- ✓ Required
- ✓ Format validation (regex)

Password Validation:
- ✓ Required
- ✓ Minimum 6 characters
- ✓ Clear error messages
```

---

## 🔐 Login Flow

### Step 1: Frontend Validation
```javascript
1. Validate email (not empty, valid format)
2. Validate password (not empty, min 6 chars)
3. Show inline error if validation fails
4. Return early, no API call
```

### Step 2: API Call
```javascript
POST /auth/login
Headers: Content-Type: application/json
Body: {
  email: "user@example.com",
  password: "password123"
}
Credentials: include (for refresh token cookie)
```

### Step 3: Response Handling

#### Success (200)
```javascript
{
  accessToken: "eyJhbGc...",
  user: {
    id: "user_123",
    email: "user@example.com",
    role: "ADMIN"
  },
  requireChangePassword: false
}
```

**Actions:**
1. ✅ Lưu accessToken vào localStorage
2. ✅ Lưu user info vào localStorage
3. ✅ Nếu remember me checked → lưu email
4. ✅ Hiển thị success alert (2 giây)
5. ✅ Redirect theo role (sau 1 giây)

#### Error (4xx/5xx)
```javascript
{
  message: "Invalid email or password"
}
```

**Actions:**
1. ❌ Hiển thị danger alert (5 giây)
2. ❌ Reset loading state
3. ❌ Không clear form (user edit lại)

---

## 🗺️ Role-Based Redirect

```javascript
ADMIN → /admin/dashboard
MANAGER → /manager/dashboard
WAREHOUSE_EMPLOYEE → /warehouse/dashboard
SALE → /sale/dashboard
CUSTOMER → /dashboard (default)
```

---

## 💾 Local Storage

### Keys
```javascript
accessToken         // JWT token for API requests
userInfo            // { id, email, role }
rememberedEmail     // User's email (if remember me checked)
```

### Example
```javascript
// After login
localStorage.getItem('accessToken')  // "eyJhbGc..."
localStorage.getItem('userInfo')     // '{"id":"123","email":"...","role":"ADMIN"}'
localStorage.getItem('rememberedEmail') // "user@example.com"
```

---

## 🎯 Component Classes

### 1. AlertManager
**Purpose**: Display alert notifications

```javascript
AlertManager.showAlert(message, type, duration)
// Types: 'danger', 'success', 'warning', 'info'
// Duration: milliseconds (default 5000)

AlertManager.clearAlerts()
// Remove all alerts
```

**Features**:
- ✅ Auto-dismiss after duration
- ✅ Manual close with button
- ✅ HTML escape for security
- ✅ Animated slide-in
- ✅ Scroll to alert on show

### 2. FormValidator
**Purpose**: Validate user input

```javascript
FormValidator.validateEmail(email)     // { valid, error }
FormValidator.validatePassword(password) // { valid, error }
FormValidator.validateForm(email, password)  // { valid, error }
FormValidator.updateFieldUI(field, isValid)  // Add/remove is-invalid class
```

### 3. PasswordToggle
**Purpose**: Toggle password visibility

```javascript
new PasswordToggle()
// Automatically binds to #togglePassword and #password
// Toggles input type: password ↔ text
// Updates icon: eye ↔ eye-slash
```

### 4. LoadingState
**Purpose**: Manage button loading state

```javascript
const loading = new LoadingState(buttonElement)
loading.show()   // Disable, show spinner, hide text
loading.hide()   // Enable, hide spinner, show text
```

### 5. StorageManager
**Purpose**: Manage localStorage safely

```javascript
StorageManager.setAccessToken(token)
StorageManager.getAccessToken()
StorageManager.setUserInfo(user)
StorageManager.getUserInfo()
StorageManager.rememberEmail(email)
StorageManager.getRememberedEmail()
StorageManager.forgetEmail()
StorageManager.clearAuth()
```

### 6. AuthAPI
**Purpose**: Handle login API call

```javascript
const result = await AuthAPI.login(email, password)
// Returns: { success: true/false, data/error: {...} }
```

### 7. RedirectManager
**Purpose**: Role-based redirect

```javascript
RedirectManager.getRedirectUrl(role)  // Get URL for role
RedirectManager.redirect(role)        // Redirect to role dashboard
```

### 8. LoginForm
**Purpose**: Main orchestrator

```javascript
new LoginForm()
// Automatically initializes:
// - Form submission handling
// - Input validation listeners
// - Password toggle
// - Remember email restore
// - Auto-focus email
```

---

## 🔍 Configuration

### LOGIN_CONFIG (trong login.js)

```javascript
LOGIN_CONFIG = {
  API_ENDPOINT: '/auth/login',
  
  STORAGE_KEYS: {
    ACCESS_TOKEN: 'accessToken',
    USER_INFO: 'userInfo',
    REMEMBERED_EMAIL: 'rememberedEmail',
  },
  
  REDIRECT_ROUTES: {
    ADMIN: '/admin/dashboard',
    MANAGER: '/manager/dashboard',
    WAREHOUSE_EMPLOYEE: '/warehouse/dashboard',
    SALE: '/sale/dashboard',
    CUSTOMER: '/dashboard',
  },
  
  VALIDATION: {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    MIN_PASSWORD_LENGTH: 6,
  },
}
```

**Cách thay đổi:**
Chỉnh sửa các giá trị trong object `LOGIN_CONFIG` ở top của `login.js`

---

## 📋 Checklists

### Frontend Validation ✅
- [x] Email required
- [x] Email format validation
- [x] Password required
- [x] Password minimum length
- [x] Real-time error clearing on input
- [x] Visual feedback (is-invalid class)

### Security ✅
- [x] Vanilla JS (no eval, no inline scripts)
- [x] HTML escape all user input
- [x] No password in localStorage
- [x] No sensitive data in localStorage
- [x] HTTPS-ready (secure cookies in prod)
- [x] CORS with credentials: include
- [x] No token in URL/query params

### UX ✅
- [x] Auto-focus email input
- [x] Remember me functionality
- [x] Clear error messages (Vietnamese)
- [x] Loading state with spinner
- [x] Button disabled while loading
- [x] Success feedback (2 sec alert)
- [x] Smooth transitions & animations
- [x] Password toggle visibility
- [x] Responsive mobile design
- [x] Accessible (aria labels)

### Mobile Responsiveness ✅
- [x] Desktop: 2-column layout
- [x] Tablet: Adaptive grid
- [x] Mobile: Single column
- [x] Small phones: Full optimization
- [x] Touch-friendly (larger buttons)
- [x] Font size scaling
- [x] Dark mode support

---

## 🚀 Usage

### 1. User accesses `/auth/login`
```
Browser → GET /auth/login → EJS renders login.ejs
```

### 2. Page loads (login.js initializes)
```javascript
document.addEventListener('DOMContentLoaded', () => {
  new LoginForm();  // Automatically initializes all components
})
```

### 3. User fills form and submits
```
Email: user@example.com
Password: ••••••••
Remember Me: ☑️ (checked)
```

### 4. Validation & API call
```javascript
1. Validate form
2. Show loading state (spinner)
3. POST /auth/login with email/password
4. Receive accessToken, user, requireChangePassword
```

### 5. Store data & redirect
```javascript
localStorage.accessToken = "eyJhbGc..."
localStorage.userInfo = '{"id":"...","role":"ADMIN"}'
localStorage.rememberedEmail = "user@example.com"

// Redirect to /admin/dashboard (based on role)
```

### 6. Next visit (optional)
```
- If remember me was checked
- Email will be pre-filled
- Remember me checkbox will be checked
```

---

## 🔄 API Integration

### Backend Requirements

**1. Controller: auth.controller.js**
```javascript
async login(req, res) {
  const { email, password } = req.body;
  
  // Validate
  if (!email || !password) {
    return res.status(400).json({
      message: 'Email & password required'
    });
  }
  
  // Authenticate
  const data = await authService.login(email, password);
  
  // Set refresh token in HTTP-only cookie
  res.cookie('refreshToken', data.refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
    path: '/'
  });
  
  // Return response
  return res.json({
    accessToken: data.accessToken,
    user: {
      id: data.user.id,
      email: data.user.email,
      role: data.user.role
    },
    requireChangePassword: data.requireChangePassword
  });
}
```

**2. Routes**
```javascript
router.post('/login', authController.login);
// No view rendering, just JSON response
```

**3. Middleware: auth.middleware.js**
```javascript
// Verify access token from localStorage before API calls
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token' });
  
  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};
```

### Frontend Usage in Other Pages

After login, include token in API requests:
```javascript
// Example: Get user dashboard data
const token = localStorage.getItem('accessToken');

fetch('/api/dashboard', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})
.then(res => res.json())
.then(data => console.log(data));
```

---

## 🐛 Troubleshooting

### Alert không hiển thị
**Kiểm tra:**
- [ ] Element `#alertContainer` có tồn tại?
- [ ] JavaScript loaded?
- [ ] Console errors?

**Fix:**
```html
<!-- Đảm bảo có này trong form-section -->
<div id="alertContainer"></div>
```

### Password toggle không hoạt động
**Kiểm tra:**
- [ ] ID `#togglePassword` đúng?
- [ ] ID `#password` đúng?
- [ ] CSS button có display?

**Fix:**
```html
<input type="password" id="password" ... />
<button type="button" class="btn-toggle-password" id="togglePassword">
  <i class="bi bi-eye"></i>
</button>
```

### localStorage không lưu
**Kiểm tra:**
- [ ] Browser hỗ trợ localStorage?
- [ ] Private/Incognito mode?
- [ ] Storage quota exceeded?

**Test:**
```javascript
// Mở DevTools Console
localStorage.setItem('test', 'value');
localStorage.getItem('test');  // Should return 'value'
```

### Remember me không hoạt động
**Kiểm tra:**
- [ ] Checkbox ID là `rememberMe`?
- [ ] Email input ID là `email`?

**Fix:**
```html
<input type="checkbox" id="rememberMe" />
<input type="email" id="email" />
```

### Redirect không hoạt động
**Kiểm tra:**
- [ ] Role value đúng chính xác?
- [ ] URL routes tồn tại?

**Debug:**
```javascript
// Console
const user = localStorage.getItem('userInfo');
console.log(JSON.parse(user).role);  // Check role value
```

---

## 📊 Performance

- ✅ CSS: ~850 lines, minified < 20KB
- ✅ JS: ~500 lines, minified < 15KB
- ✅ No external dependencies (except Bootstrap)
- ✅ Fast: DOM parsing, no re-renders
- ✅ Images: 0 (uses Bootstrap Icons only)

---

## 🔐 Security Checklist

- ✅ No hardcoded credentials
- ✅ XSS prevention (HTML escape)
- ✅ CSRF token ready (if using POST)
- ✅ SQL injection safe (backend validates)
- ✅ Password not logged/stored
- ✅ HTTPS required in production
- ✅ HTTP-only cookies for refresh token
- ✅ Secure token expiration needed (backend)
- ✅ Rate limiting needed (backend)
- ✅ CORS configured correctly

---

## 📝 Notes

### Remember Me Duration
- Hiện tại: localStorage không expire
- Khuyến nghị: Implement backend session expiration
- Frontend: Clear localStorage khi logout

### Change Password Flow
Nếu `requireChangePassword: true`:
```javascript
// Redirect tới /auth/change-password
// Không redirect tới dashboard
window.location.href = '/auth/change-password';
```

### Token Refresh
- Frontend lưu accessToken (short-lived)
- Browser tự động gửi refreshToken cookie (long-lived)
- Backend endpoint /auth/refresh để lấy token mới
- Implement auto-refresh logic nếu token expired

### Error Handling
- Network errors: "Lỗi kết nối. Vui lòng kiểm tra đường truyền."
- Server errors: Từ response `data.message`
- Validation errors: Frontend validation rules

---

## 🤝 Contributing

Khi update login logic:

1. **CSS Changes**: Update login.css
2. **JS Changes**: Update login.js, test all classes
3. **HTML Changes**: Update login.ejs
4. **Test**:
   - [ ] Desktop responsive
   - [ ] Mobile responsive
   - [ ] All validations work
   - [ ] Remember me works
   - [ ] Redirect works
   - [ ] API integration works
   - [ ] No console errors

---

## 📞 Support

Vấn đề? Kiểm tra:
1. Browser Console (F12) cho errors
2. Network tab cho API calls
3. Application tab cho localStorage
4. CSS Media Queries cho responsive

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Status**: Production Ready ✅
