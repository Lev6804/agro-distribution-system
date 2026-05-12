const express = require('express');
const router = express.Router();

const { verifyAccessToken } = require('../../core/middlewares/auth.middleware');
const { authorizeRoles } = require('../../core/middlewares/role.middleware');

/* =========================================================
   ADMIN GUARD
========================================================= */
const adminGuard = [
  verifyAccessToken,
  authorizeRoles([1]),
  (req, res, next) => {
    res.locals.user = req.user;
    next();
  }
];

/* ===== ADMIN DASHBOARD ===== */
router.get('/dashboard', adminGuard, (req, res) => {
  res.render('admin/dashboard', {
    title: 'Dashboard',
    currentPage: 'dashboard',
    user: req.user
  });
});

/* ===== ADMIN USER MANAGEMENT ===== */
router.get('/users', adminGuard, (req, res) => {
  res.render('admin/users', {
    title: 'Quản lý tài khoản',
    currentPage: 'users',
    user: req.user
  });
});

/* ===== CREATE USER ===== */
router.get('/users/create', adminGuard, (req, res) => {
  res.render('admin/create-user', {
    title: 'Tạo tài khoản mới',
    currentPage: 'users',
    user: req.user
  });
});

/* ===== EDIT USER ===== */
router.get('/users/edit/:id', adminGuard, (req, res) => {
  res.render('admin/edit-user', {
    title: 'Chỉnh sửa tài khoản',
    currentPage: 'users',
    user: req.user,
    userId: req.params.id
  });
});

/* ===== ROLES ===== */
router.get('/roles', adminGuard, (req, res) => {
  res.render('admin/roles', {
    title: 'Phân quyền',
    currentPage: 'roles',
    user: req.user
  });
});

/* ===== SETTINGS ===== */
router.get('/settings', adminGuard, (req, res) => {
  res.render('admin/settings', {
    title: 'Cài đặt',
    currentPage: 'settings',
    user: req.user
  });
});

module.exports = router; // ⭐ FIX QUAN TRỌNG