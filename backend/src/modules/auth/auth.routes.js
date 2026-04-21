const express = require('express');
const router = express.Router();

const controller = require('./auth.controller');

const verifyToken = require('../../core/middlewares/auth.middleware');
const authorize = require('../../core/middlewares/role.middleware');

const ROLES = require('../../core/constants/roles');

// login
router.post('/login', controller.login);

// register (có phân quyền)
router.post(
  '/register',
  verifyToken,
  authorize([1, 2]), // ADMIN + SALE
  controller.register
);

module.exports = router;