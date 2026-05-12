const express = require('express');
const router = express.Router();

const productController = require('./product.controller');
const { verifyAccessToken } = require('../../core/middlewares/auth.middleware');
const { authorizeRoles } = require('../../core/middlewares/role.middleware');

/* ================= PUBLIC ROUTES ================= */

/* CATEGORY WITH PRODUCTS (SPECIFIC FIRST) */
router.get('/categories-with-products', productController.getCategoriesWithProducts);

/* SEARCH */
router.get('/search', productController.search);

/* CATEGORY FILTER */
router.get('/category/:id', productController.getByCategory);

/* GET ALL */
router.get('/', productController.getAll);

/* GET DETAIL (MUST BE LAST) */
router.get('/:id', productController.getById);


/* ================= ADMIN ROUTES ================= */

/* CREATE PRODUCT */
router.post(
  '/',
  verifyAccessToken,
  authorizeRoles([1]), // admin
  productController.create
);

// /* UPDATE PRODUCT (nếu bạn có service) */
// router.put(
//   '/:id',
//   verifyAccessToken,
//   authorizeRoles([1]),
//   productController.update
// );

// /* DELETE PRODUCT (nếu bạn có service) */
// router.delete(
//   '/:id',
//   verifyAccessToken,
//   authorizeRoles([1]),
//   productController.remove
// );

module.exports = router;