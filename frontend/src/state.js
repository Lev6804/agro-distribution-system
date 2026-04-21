const state = {
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null
};

export function setUser(user, token) {
  state.user = user;
  state.token = token;

  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('token', token);
}

export function logout() {
  state.user = null;
  state.token = null;

  localStorage.removeItem('user');
  localStorage.removeItem('token');
}

export default state;