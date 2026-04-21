const productService = require('./product.service');

const productController = {

  /* ================== GET ALL ================== */
  async getAll(req, res, next) {
    try {
      const data = await productService.findAll();
      res.json({
        success: true,
        data
      });
    } catch (err) {
      next(err);
    }
  },

  /* ================== GET BY ID ================== */
  async getById(req, res, next) {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        return res.status(400).json({
          success: false,
          message: 'ID không hợp lệ'
        });
      }

      const product = await productService.findById(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Không tìm thấy sản phẩm'
        });
      }

      res.json({
        success: true,
        data: product
      });

    } catch (err) {
      next(err);
    }
  },

  /* ================== CREATE ================== */
  async create(req, res, next) {
    try {
      const created = await productService.create(req.body);

      res.status(201).json({
        success: true,
        message: 'Tạo sản phẩm thành công',
        data: created
      });

    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message
      });
    }
  },

  /* ================== GET BY CATEGORY ================== */
  async getByCategory(req, res, next) {
    try {
      const categoryId = parseInt(req.params.id);

      if (isNaN(categoryId)) {
        return res.status(400).json({
          success: false,
          message: 'Category ID không hợp lệ'
        });
      }

      const products = await productService.getByCategory(categoryId);

      res.json({
        success: true,
        data: products
      });

    } catch (err) {
      next(err);
    }
  },

  /* ================== CATEGORY + PRODUCTS ================== */
  async getCategoriesWithProducts(req, res, next) {
    try {
      const data = await productService.getCategoriesWithProducts();

      res.json({
        success: true,
        data
      });

    } catch (err) {
      next(err);
    }
  }
};

module.exports = productController;