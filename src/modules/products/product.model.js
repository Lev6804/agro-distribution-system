const productModel = {
  toResponse(row) {
    return {
      id: row.ProductID,
      name: row.ProductName,
      description: row.Description,
      price: row.Price,
      quantity: row.Quantity,

      category: {
        id: row.CategoryID,
        name: row.CategoryName,
      },

      status: {
        id: row.StatusID,
        name: row.StatusName,
      },

      unit: {
        id: row.UnitID,
        name: row.UnitName,
      },

      image: {
        id: row.ImageID,
        url: row.ImageURL,
      },
    };
  },

  toDatabase(payload) {
    return {
      ProductName: payload.name,
      Description: payload.description,
      Price: payload.price,
      Quantity: payload.quantity,
      CategoryID: payload.categoryId,
      StatusID: payload.statusId,
      UnitID: payload.unitId,
      ImageID: payload.imageId,
    };
  },
};

module.exports = productModel;