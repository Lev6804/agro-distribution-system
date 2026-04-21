const db = require('../../config/database');

const authRepository = {
  async findByEmail(email) {
    const [rows] = await db.execute(
      `SELECT u.*, r.name as role_name
       FROM users u
       JOIN roles r ON u.role_id = r.id
       WHERE u.email = ?`,
      [email]
    );
    return rows[0];
  },

  async createUser({ email, password, role_id }) {
    const [result] = await db.execute(
      `INSERT INTO users (email, password, role_id)
       VALUES (?, ?, ?)`,
      [email, password, role_id]
    );
    return result.insertId;
  }
};

module.exports = authRepository;