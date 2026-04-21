const authService = require('./auth.service');

const authController = {
  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Thiếu email hoặc mật khẩu'
        });
      }

      const result = await authService.login({ email, password });

      return res.status(200).json({
        success: true,
        message: 'Đăng nhập thành công',
        data: result
      });

    } catch (err) {
      return res.status(401).json({
        success: false,
        message: err.message
      });
    }
  },

  async register(req, res) {
    try {
      const { email, password, role_id } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Thiếu email hoặc mật khẩu'
        });
      }

      const userId = await authService.register({
        email,
        password,
        role_id,          // 🔥 FIX QUAN TRỌNG
        currentUser: req.user
      });

      return res.status(201).json({
        success: true,
        message: 'Tạo tài khoản thành công',
        data: { userId }
      });

    } catch (err) {
      return res.status(403).json({
        success: false,
        message: err.message
      });
    }
  }
};

module.exports = authController;