const { pool } = require('../../config/database');
const productModel = require('./product.model');

/* ================== COMMON SELECT ================== */
const PRODUCT_SELECT = `
  SELECT 
    p.ProductID,
    p.ProductName,
    p.Description,
    p.Price,

    inv.Quantity,

    p.CategoryID,
    c.CategoryName,

    p.StatusID,
    s.Name AS StatusName,

    p.UnitID,
    u.Name AS UnitName,

    p.ImageID,
    i.URL AS ImageURL

  FROM products p

  LEFT JOIN category c
    ON p.CategoryID = c.CategoryID

  LEFT JOIN product_status s
    ON p.StatusID = s.StatusID

  LEFT JOIN product_unit u
    ON p.UnitID = u.PUnitID

  LEFT JOIN product_image i
    ON p.ImageID = i.ImageID

  LEFT JOIN inventory inv
    ON p.ProductID = inv.ProductID
`;

/* ================== REPOSITORY ================== */
const productRepository = {

  /* ================== GET ALL ================== */
  async findAll() {
    const [rows] = await pool.execute(PRODUCT_SELECT);
    return rows.map(productModel.toResponse);
  },

  /* ================== GET BY ID ================== */
  async findById(id) {
    const [rows] = await pool.execute(
      `${PRODUCT_SELECT} WHERE p.ProductID = ?`,
      [id]
    );

    return rows.length
      ? productModel.toResponse(rows[0])
      : null;
  },

  /* ================== CREATE ================== */
  async create(payload) {
    const data = productModel.toDatabase(payload);

    const [result] = await pool.execute(`
      INSERT INTO products 
      (
        ProductName,
        Description,
        Price,
        CategoryID,
        StatusID,
        UnitID,
        ImageID
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      data.ProductName,
      data.Description,
      data.Price,
      data.CategoryID,
      data.StatusID,
      data.UnitID,
      data.ImageID
    ]);

    return {
      id: result.insertId,
      ...payload
    };
  },

  /* ================== BY CATEGORY ================== */
  async findByCategoryId(categoryId) {
    console.log("CATEGORY ID:", categoryId);

    const [rows] = await pool.execute(
      `${PRODUCT_SELECT} WHERE p.CategoryID = ?`,
      [categoryId]
    );

    console.log("ROWS:", rows.length);

    return rows.map(productModel.toResponse);
  },

  /* ================== CATEGORY + PRODUCTS ================== */
  async getCategoriesWithProducts() {
    const [categories] = await pool.execute(`
      SELECT 
        CategoryID AS id,
        CategoryName AS name
      FROM category
    `);

    const [products] = await pool.execute(PRODUCT_SELECT);
    const formattedProducts = products.map(productModel.toResponse);

    const map = {};

    for (const product of formattedProducts) {
      const categoryId = product.category.id;

      if (!map[categoryId]) {
        map[categoryId] = [];
      }

      map[categoryId].push(product);
    }

    return categories.map(category => ({
      id: category.id,
      name: category.name,
      products: map[category.id] || []
    }));
  }
};

module.exports = productRepository;