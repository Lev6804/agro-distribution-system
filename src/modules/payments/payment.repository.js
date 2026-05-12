const db = require('../../config/database');
const paymentModel = require('./payment.model');

const paymentRepository = {

  /* ================== CREATE PAYMENT ================== */
  async createPayment(payload) {
    const data = paymentModel.toDatabase(payload);

    const [result] = await db.execute(`
      INSERT INTO payments 
      (order_id, amount, payment_method, transaction_id, status, payment_date, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      data.order_id,
      data.amount,
      data.payment_method,
      data.transaction_id,
      data.status,
      data.payment_date,
      data.notes,
    ]);

    return {
      id: result.insertId,
      ...payload
    };
  },

  /* ================== GET PAYMENT BY ID ================== */
  async getPaymentById(paymentId) {
    const [rows] = await db.execute(`
      SELECT * FROM payments
      WHERE id = ?
    `, [paymentId]);

    return rows[0] ? paymentModel.toResponse(rows[0]) : null;
  },

  /* ================== GET PAYMENTS BY ORDER ID ================== */
  async getPaymentsByOrderId(orderId) {
    const [rows] = await db.execute(`
      SELECT * FROM payments
      WHERE order_id = ?
      ORDER BY created_at DESC
    `, [orderId]);

    return rows.map(paymentModel.toResponse);
  },

  /* ================== UPDATE PAYMENT STATUS ================== */
  async updatePaymentStatus(paymentId, status) {
    const [result] = await db.execute(`
      UPDATE payments
      SET status = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [status, paymentId]);

    return result.affectedRows > 0;
  },

  /* ================== GET TOTAL PAID FOR ORDER ================== */
  async getTotalPaidForOrder(orderId) {
    const [rows] = await db.execute(`
      SELECT 
        SUM(CASE WHEN status = 'COMPLETED' THEN amount ELSE 0 END) as total_paid,
        COUNT(*) as payment_count
      FROM payments
      WHERE order_id = ?
    `, [orderId]);

    return {
      totalPaid: rows[0].total_paid || 0,
      paymentCount: rows[0].payment_count || 0,
    };
  },
};

module.exports = paymentRepository;
