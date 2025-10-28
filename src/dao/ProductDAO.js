import { Product } from '../models/Product.js';

export class ProductDAO {
  list(filter={}, proj=null, opts={}){ return Product.find(filter, proj, opts); }
  getById(id){ return Product.findById(id); }
  create(data){ return Product.create(data); }
  update(id, data){ return Product.findByIdAndUpdate(id, data, { new: true }); }
  delete(id){ return Product.findByIdAndDelete(id); }
}
export const productDAO = new ProductDAO();
