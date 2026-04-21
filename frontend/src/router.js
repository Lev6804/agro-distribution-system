import renderLogin from './pages/auth/login.js';
import renderProducts from './pages/products/index.js';

export default function router() {
  const hash = window.location.hash;

  if (!hash || hash === '#/') {
    renderLogin();
    return;
  }

  if (hash === '#/login') {
    renderLogin();
    return;
  }

  if (hash === '#/products') {
    renderProducts();
    return;
  }
}