module.exports = function authorize(roles = []) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Chưa đăng nhập' });
    }

    if (!roles.includes(req.user.role_id)) {
      return res.status(403).json({ message: 'Không có quyền' });
    }

    next();
  };
};