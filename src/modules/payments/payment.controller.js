const paymentService = require('./payment.service');

const paymentController = {

  /* ================== RECORD PAYMENT ================== */
  async recordPayment(req, res, next) {
    try {
      const userId = req.user.id;
      const { orderId, amount, paymentMethod, transactionId, notes } = req.body;

      if (!orderId || !amount) {
        return res.status(400).json({
          success: false,
          message: 'Thiếu orderId hoặc amount'
        });
      }

      const payment = await paymentService.recordPayment(
        orderId,
        userId,
        amount,
        paymentMethod,
        transactionId,
        notes
      );

      const paymentInfo = await paymentService.getPaymentInfo(orderId);

      res.status(201).json({
        success: true,
        message: 'Ghi nhận thanh toán thành công',
        data: {
          payment,
          ...paymentInfo
        }
      });

    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message
      });
    }
  },

  /* ================== GET PAYMENT INFO ================== */
  async getPaymentInfo(req, res, next) {
    try {
      const userId = req.user.id;
      const { orderId } = req.params;

      const paymentInfo = await paymentService.getPaymentInfo(parseInt(orderId));

      // Check if order belongs to user
      if (paymentInfo.order.userId !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Bạn không có quyền xem thông tin thanh toán này'
        });
      }

      res.json({
        success: true,
        data: paymentInfo
      });

    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message
      });
    }
  },
};

module.exports = paymentController;
