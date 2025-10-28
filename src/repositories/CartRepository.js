// src/repositories/CartRepository.js
import Cart from '../models/Cart.js';

class CartRepository {
  findById(id, { populate = false } = {}) {
    const q = Cart.findById(id);
    return populate ? q.populate('products.product') : q;
  }

  async addProduct(cid, pid, qty = 1) {
    const cart = await Cart.findById(cid);
    if (!cart) return null;

    if (!Array.isArray(cart.products)) cart.products = [];
    const idx = cart.products.findIndex(p => p.product.toString() === pid);
    if (idx >= 0) {
      cart.products[idx].quantity += qty;
    } else {
      cart.products.push({ product: pid, quantity: qty });
    }
    await cart.save();
    return cart;
  }

  async removeProduct(cid, pid) {
    const cart = await Cart.findById(cid);
    if (!cart) return null;

    if (!Array.isArray(cart.products)) cart.products = [];
    cart.products = cart.products.filter(p => p.product.toString() !== pid);
    await cart.save();
    return cart;
  }

  async clear(cid) {
    const cart = await Cart.findById(cid);
    if (!cart) return null;

    cart.products = [];
    await cart.save();
    return cart;
  }

  save(cart) {
    return cart.save();
  }
}

export const cartRepository = new CartRepository();
