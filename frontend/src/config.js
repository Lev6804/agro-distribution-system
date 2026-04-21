// Prefer relative /api so Vite proxy + production reverse proxy work by default.
// Override with VITE_API_BASE_URL when deploying separately.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const routes = {
  login: '#/login',
  products: '#/products',
  productDetail: (id) => `#/products/${id}`,
  category: (id) => `#/category/${id}`,
  orders: '#/orders',
  inventory: '#/inventory',
};

