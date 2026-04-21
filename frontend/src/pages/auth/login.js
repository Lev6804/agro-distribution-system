import { login } from '../../services/authService.js';

export default function renderLogin() {
  const app = document.getElementById('app');

  app.innerHTML = `
    <div class="login-container">
      <h2>Đăng nhập</h2>

      <form id="loginForm">
        <input type="email" id="email" placeholder="Email" required />
        <input type="password" id="password" placeholder="Mật khẩu" required />
        <button type="submit">Login</button>
      </form>

      <p id="error" style="color:red;"></p>
    </div>
  `;

  const form = document.getElementById('loginForm');
  const error = document.getElementById('error');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      const res = await login(email, password);

      // 🔥 redirect theo role
      const role = res.data.user.role_id;

      if (role === 1) {
        window.location.hash = '#/admin';
      } else {
        window.location.hash = '#/products';
      }

    } catch (err) {
      error.textContent = err.message;
    }
  });
}