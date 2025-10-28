import { productRepository } from '../repositories/ProductRepository.js';
export class ProductService {
  list(f){ return productRepository.list(f); }
  getById(id){ return productRepository.getById(id); }
  create(d){ return productRepository.create(d); }
  update(id,d){ return productRepository.update(id,d); }
  delete(id){ return productRepository.delete(id); }
}
export const productService = new ProductService();
