import Product from '../models/Product.js';

class ProductRepository {
  async list(filter = {}) {
    return Product.find(filter);
  }

  async getById(id) {
    return Product.findById(id);
  }

  async create(data) {
    return Product.create(data);
  }

  async update(id, data) {
    return Product.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return Product.findByIdAndDelete(id);
  }
}

export const productRepository = new ProductRepository();

