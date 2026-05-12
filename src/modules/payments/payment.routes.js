const express = require('express');
const router = express.Router();

const paymentController = require('./payment.controller');

const { verifyAccessToken } = require('../../core/middlewares/auth.middleware');
const { authorizeRoles } = require('../../core/middlewares/role.middleware');

/* ================= RECORD PAYMENT ================= */
router.post(
  '/',
  verifyAccessToken,
  authorizeRoles([3]), // CUSTOMER
  paymentController.recordPayment
);

/* ================= GET PAYMENT INFO ================= */
router.get(
  '/:orderId',
  verifyAccessToken,
  authorizeRoles([3]), // CUSTOMER
  paymentController.getPaymentInfo
);

module.exports = router;
