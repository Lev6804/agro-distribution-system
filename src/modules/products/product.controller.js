const productService = require('./product.service');

/* ================== HELPERS ================== */
const toInt = (value) => {
  const num = parseInt(value);
  return isNaN(num) ? null : num;
};

const badRequest = (res, message) => {
  return res.status(400).json({
    success: false,
    message
  });
};

/* ================== CONTROLLER ================== */
const productController = {

  /* ================== GET ALL ================== */
  async getAll(req, res, next) {
    try {
      const {
        page = 1,
        limit = 10,
        keyword = "",
        categoryId,
        sort = "newest"
      } = req.query;

      const data = await productService.findAll({
        page: Number(page),
        limit: Number(limit),
        keyword: keyword.trim(),
        categoryId: toInt(categoryId),
        sort
      });

      res.json({ success: true, data });

    } catch (err) {
      next(err);
    }
  },

  /* ================== SEARCH ================== */
  async search(req, res, next) {
    try {
      const q = (req.query.q || "").trim();

      if (!q) return badRequest(res, "Thiếu từ khóa tìm kiếm");

      const data = await productService.search(q);

      res.json({ success: true, data });

    } catch (err) {
      next(err);
    }
  },

  /* ================== GET BY ID ================== */
  async getById(req, res, next) {
    try {
      const id = toInt(req.params.id);

      if (!id) return badRequest(res, "ID không hợp lệ");

      const product = await productService.findById(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Không tìm thấy sản phẩm"
        });
      }

      res.json({ success: true, data: product });

    } catch (err) {
      next(err);
    }
  },

  /* ================== CREATE ================== */
  async create(req, res) {
    try {
      const created = await productService.create(req.body);

      res.status(201).json({
        success: true,
        message: "Tạo sản phẩm thành công",
        data: created
      });

    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message || "Lỗi tạo sản phẩm"
      });
    }
  },

  /* ================== GET BY CATEGORY ================== */
  async getByCategory(req, res, next) {
    try {
      const categoryId = toInt(req.params.id);

      if (!categoryId) {
        return badRequest(res, "Category ID không hợp lệ");
      }

      const products = await productService.getByCategory(categoryId);

      res.json({ success: true, data: products });

    } catch (err) {
      next(err);
    }
  },

  /* ================== CATEGORY + PRODUCTS ================== */
  async getCategoriesWithProducts(req, res, next) {
    try {
      const data = await productService.getCategoriesWithProducts();

      res.json({ success: true, data });

    } catch (err) {
      next(err);
    }
  }
};

module.exports = productController;