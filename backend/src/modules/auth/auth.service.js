const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authRepository = require('./auth.repository');

const ROLES = {
  ADMIN: 1,
  SALE: 2,
  CUSTOMER: 3,
  WAREHOUSE_EMPLOYEE : 4,
  MANAGER: 5
};

const authService = {
  async login({ email, password }) {
    const user = await authRepository.findByEmail(email);

    if (!user) throw new Error('Email không tồn tại');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Sai mật khẩu');

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role_id: user.role_id,
        role_name: user.role_name
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        role_id: user.role_id,
        role_name: user.role_name
      }
    };
  },

  async register({ email, password, role_id, currentUser }) {
  const exist = await authRepository.findByEmail(email);
  if (exist) throw new Error('Email đã tồn tại');

  const hashedPassword = await bcrypt.hash(password, 10);

  // 🔥 không có user đăng nhập
  if (!currentUser) {
    throw new Error('Chưa đăng nhập');
  }

  const creatorRole = currentUser.role_id;

  // 🔥 ADMIN: tạo được tất cả role
  if (creatorRole === ROLES.ADMIN) {
    if (!role_id) throw new Error('Thiếu role_id');
    // ADMIN được chọn bất kỳ role_id
  }

  // 🔥 SALE: chỉ tạo CUSTOMER
  else if (creatorRole === ROLES.SALE) {
    if (role_id !== ROLES.CUSTOMER) {
      throw new Error('SALE chỉ được tạo CUSTOMER');
    }
  }

  // 🔥 CUSTOMER: không được tạo user
  else {
    throw new Error('Không có quyền tạo tài khoản');
  }

  return await authRepository.createUser({
    email,
    password: hashedPassword,
    role_id
  });
}
};

module.exports = authService;