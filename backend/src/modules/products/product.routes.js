const express = require('express');
const router = express.Router();
const productController = require('./product.controller');


// ================= CUSTOMER =================

// Lấy sản phẩm theo danh mục
router.get('/category/:id', productController.getByCategory);

// Lấy danh mục + sản phẩm
router.get('/categories-with-products', productController.getCategoriesWithProducts);

// Lấy tất cả sản phẩm
router.get('/', productController.getAll);

// ⚠️ luôn để cuối
router.get('/:id', productController.getById);


// ================= ADMIN =================

// Tạo sản phẩm
router.post('/', productController.create);

module.exports = router;