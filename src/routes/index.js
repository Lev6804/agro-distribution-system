const authRoutes = require('../modules/auth/auth.routes');
const userRoutes = require('../modules/users/user.routes');
const productRoutes = require('../modules/products/product.routes');

// Page routes
const authPageRoutes = require('../modules/auth/auth.page.routes');
const userPageRoutes = require('../modules/users/user.page.routes');
const adminPageRoutes = require('../modules/users/admin.page.routes');

module.exports = (app) => {


  // API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/products', productRoutes);

  // Page Routes
  app.use('/', authPageRoutes);
  app.use('/', userPageRoutes);
  app.use('/admin', adminPageRoutes);
};