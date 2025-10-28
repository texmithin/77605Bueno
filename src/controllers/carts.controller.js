// src/controllers/carts.controller.js
import { cartRepository } from '../repositories/CartRepository.js';

// GET /api/carts/:cid
export const getCart = async (req, res, next) => {
  try {
    const { cid } = req.params;
    const cart = await cartRepository.findById(cid, { populate: true });
    if (!cart) return res.status(404).json({ error: 'Carrito no encontrado' });
    res.json({ cart });
  } catch (e) {
    next(e);
  }
};

// POST /api/carts/:cid/product/:pid
export const addToCart = async (req, res, next) => {
  try {
    const { cid, pid } = req.params;
    const quantity = Math.max(1, Number(req.body?.quantity ?? 1));

    // Seguridad extra (además de middlewares)
    if (req.user.role !== 'user' || req.user.cart?.toString() !== cid) {
      return res.status(403).json({ error: 'No autorizado a modificar este carrito' });
    }

    const cart = await cartRepository.addProduct(cid, pid, quantity);
    if (!cart) return res.status(404).json({ error: 'Carrito no encontrado' });

    const populated = await cart.populate('products.product');
    res.json({ cart: populated });
  } catch (e) {
    next(e);
  }
};

// DELETE /api/carts/:cid/product/:pid
export const removeFromCart = async (req, res, next) => {
  try {
    const { cid, pid } = req.params;

    if (req.user.role !== 'user' || req.user.cart?.toString() !== cid) {
      return res.status(403).json({ error: 'No autorizado a modificar este carrito' });
    }

    const cart = await cartRepository.removeProduct(cid, pid);
    if (!cart) return res.status(404).json({ error: 'Carrito no encontrado' });

    const populated = await cart.populate('products.product');
    res.json({ cart: populated });
  } catch (e) {
    next(e);
  }
};

// DELETE /api/carts/:cid
export const clearCart = async (req, res, next) => {
  try {
    const { cid } = req.params;

    if (req.user.role !== 'user' || req.user.cart?.toString() !== cid) {
      return res.status(403).json({ error: 'No autorizado a modificar este carrito' });
    }

    const cart = await cartRepository.clear(cid);
    if (!cart) return res.status(404).json({ error: 'Carrito no encontrado' });

    res.json({ message: 'Carrito vaciado con éxito' });
  } catch (e) {
    next(e);
  }
};
