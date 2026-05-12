const productRepository = require('./product.repository');

const productService = {

  /* ================== GET ALL ================== */
  async findAll(params) {
    return productRepository.findAll(params);
  },

  /* ================== SEARCH ================== */
  async search(keyword) {
    if (!keyword?.trim()) {
      throw new Error('Từ khóa tìm kiếm không hợp lệ');
    }

    return productRepository.search(keyword.trim());
  },

  /* ================== GET BY ID ================== */
  async findById(id) {
    const productId = Number(id);

    if (!productId || isNaN(productId)) {
      throw new Error('ID sản phẩm không hợp lệ');
    }

    return productRepository.findById(productId);
  },

  /* ================== CREATE ================== */
  async create(payload) {
    const {
      ProductName,
      Price,
      CategoryID,
      Quantity
    } = payload;

    if (!ProductName?.trim()) {
      throw new Error('Tên sản phẩm là bắt buộc');
    }

    if (Price === undefined || Price === null || Price < 0) {
      throw new Error('Giá không hợp lệ');
    }

    if (!CategoryID) {
      throw new Error('Danh mục là bắt buộc');
    }

    if (Quantity === undefined || Quantity === null || Quantity < 0) {
      throw new Error('Số lượng không hợp lệ');
    }

    return productRepository.create(payload);
  },

  /* ================== BY CATEGORY ================== */
async getByCategory(categoryId) {
  const id = Number(categoryId);

  if (Number.isNaN(id)) {
    throw new Error('Category ID không hợp lệ');
  }

  return productRepository.findByCategoryId(id);
},

  /* ================== CATEGORY + PRODUCTS ================== */
  async getCategoriesWithProducts() {
    return productRepository.getCategoriesWithProducts();
  }
};

module.exports = productService;