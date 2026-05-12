const paymentRepository = require('./payment.repository');
const orderRepository = require('../orders/order.repository');
const paymentModel = require('./payment.model');

const paymentService = {

  /* ================== RECORD PAYMENT ================== */
  async recordPayment(orderId, userId, amount, paymentMethod, transactionId, notes) {
    if (!orderId || isNaN(orderId)) {
      throw new Error('Order ID không hợp lệ');
    }

    if (!userId || isNaN(userId)) {
      throw new Error('User ID không hợp lệ');
    }

    if (!amount || amount <= 0) {
      throw new Error('Số tiền thanh toán phải lớn hơn 0');
    }

    // Get order
    const order = await orderRepository.getOrderById(orderId);

    if (!order) {
      throw new Error('Đơn hàng không tồn tại');
    }

    // Check if order belongs to user
    if (order.userId !== userId) {
      throw new Error('Bạn không có quyền thanh toán cho đơn hàng này');
    }

    // Check if amount is valid
    const totalPaid = await paymentRepository.getTotalPaidForOrder(orderId);
    const remainingAmount = order.totalAmount - totalPaid.totalPaid;

    if (amount > remainingAmount) {
      throw new Error(`Số tiền thanh toán vượt quá số tiền còn lại (${remainingAmount})`);
    }

    // Create payment record
    const payment = await paymentRepository.createPayment({
      orderId,
      amount,
      paymentMethod,
      transactionId,
      status: 'COMPLETED',
      paymentDate: new Date(),
      notes,
    });

    // Update order payment status
    const newTotalPaid = totalPaid.totalPaid + amount;
    let paymentStatus = 'PARTIAL';

    if (newTotalPaid >= order.totalAmount) {
      paymentStatus = 'PAID';
    }

    await orderRepository.updatePaymentStatus(orderId, paymentStatus);

    return payment;
  },

  /* ================== GET ORDER PAYMENTS ================== */
  async getOrderPayments(orderId) {
    if (!orderId || isNaN(orderId)) {
      throw new Error('Order ID không hợp lệ');
    }

    return paymentRepository.getPaymentsByOrderId(orderId);
  },

  /* ================== GET PAYMENT INFO ================== */
  async getPaymentInfo(orderId) {
    if (!orderId || isNaN(orderId)) {
      throw new Error('Order ID không hợp lệ');
    }

    const order = await orderRepository.getOrderById(orderId);

    if (!order) {
      throw new Error('Đơn hàng không tồn tại');
    }

    const totalPaid = await paymentRepository.getTotalPaidForOrder(orderId);
    const payments = await paymentRepository.getPaymentsByOrderId(orderId);

    return {
      order: {
        id: order.id,
        orderCode: order.orderCode,
        totalAmount: order.totalAmount,
        paymentStatus: order.paymentStatus,
      },
      payments,
      summary: {
        totalAmount: order.totalAmount,
        totalPaid: totalPaid.totalPaid,
        remainingAmount: order.totalAmount - totalPaid.totalPaid,
        paymentCount: totalPaid.paymentCount,
      },
    };
  },
};

module.exports = paymentService;
