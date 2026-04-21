module.exports = {
  login(req, res, next) {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Missing fields' });
    }

    next();
  },

  register(req, res, next) {
    const { username, password } = req.body;

    if (!username || password.length < 6) {
      return res.status(400).json({ message: 'Invalid data' });
    }

    next();
  }
};