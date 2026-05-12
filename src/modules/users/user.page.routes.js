module.exports = (app) => {

  console.log('authRoutes:', authRoutes);
  console.log('userRoutes:', userRoutes);
  console.log('productRoutes:', productRoutes);

  console.log('authPageRoutes:', authPageRoutes);
  console.log('userPageRoutes:', userPageRoutes);
  console.log('adminPageRoutes:', adminPageRoutes);

  app.use('/api/auth', authRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/products', productRoutes);

  app.use('/', authPageRoutes);
  app.use('/', userPageRoutes);
  app.use('/admin', adminPageRoutes);
};const express = require('express');
const router = express.Router();

const { verifyAccessToken } = require('../../core/middlewares/auth.middleware');

/* =========================================================
   USER DASHBOARD
========================================================= */
router.get(
  '/dashboard',
  verifyAccessToken,
  (req, res) => {

    res.render('/user/dashboard', {
      title: 'User Dashboard',
      user: req.user
    });

  }
);

/* =========================================================
   CHANGE PASSWORD PAGE
========================================================= */
router.get(
  '/change-password',
  verifyAccessToken,
  (req, res) => {

    res.render('/user/change-password', {
      title: 'Change Password',
      user: req.user,
      error: null,
      success: null
    });

  }
);

/* =========================================================
   USER SETTINGS
========================================================= */
router.get(
  '/settings',
  verifyAccessToken,
  (req, res) => {

    res.render('/user/settings', {
      title: 'Settings',
      user: req.user
    });

  }
);

module.exports = router;