const productRepository = require('./product.repository');

const productService = {

  /* ================== GET ALL ================== */
  async findAll() {
    return productRepository.findAll();
  },

  /* ================== GET BY ID ================== */
  async findById(id) {
    if (id === undefined || id === null || isNaN(id)) {
      throw new Error('ID sản phẩm không hợp lệ');
    }

    return productRepository.findById(id);
  },

  /* ================== CREATE ================== */
  async create(payload) {
    const {
      ProductName,
      Price,
      CategoryID,
      Quantity
    } = payload;

    if (!ProductName || ProductName.trim() === '') {
      throw new Error('Tên sản phẩm không được bỏ trống');
    }

    if (Price === undefined || Price < 0) {
      throw new Error('Giá không hợp lệ');
    }

    if (!CategoryID) {
      throw new Error('Thiếu CategoryID');
    }

    if (Quantity === undefined || Quantity < 0) {
      throw new Error('Số lượng không hợp lệ');
    }

    return productRepository.create(payload);
  },

  /* ================== GET BY CATEGORY ================== */
  async getByCategory(categoryId) {
    if (!categoryId || isNaN(categoryId)) {
      throw new Error('Category ID không hợp lệ');
    }

    return productRepository.findByCategoryId(categoryId);
  },

  /* ================== GROUP CATEGORY ================== */
  async getAllGroupByCategory() {
    return productRepository.findAllGroupByCategory?.();
  },

  async getCategoriesWithProducts() {
    return productRepository.getCategoriesWithProducts();
  }
};

module.exports = productService;