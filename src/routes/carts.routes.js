import { Router } from 'express';
import passport from 'passport';
import { authorize, ensureOwnCart } from '../middlewares/authorize.middleware.js';
import {
  getCart,
  addToCart,
  removeFromCart,
  clearCart
} from '../controllers/carts.controller.js';

const router = Router();

// Ver carrito (solo dueño)
router.get('/:cid',
  passport.authenticate('current', { session: false }),
  ensureOwnCart('cid'),
  getCart
);

// Agregar producto al carrito (solo USER y dueño del carrito)
router.post('/:cid/product/:pid',
  passport.authenticate('current', { session: false }),
  authorize('user'),
  ensureOwnCart('cid'),
  addToCart
);

// Eliminar producto del carrito (solo USER y dueño del carrito)
router.delete('/:cid/product/:pid',
  passport.authenticate('current', { session: false }),
  authorize('user'),
  ensureOwnCart('cid'),
  removeFromCart
);

// Vaciar carrito completo (solo USER y dueño del carrito)
router.delete('/:cid',
  passport.authenticate('current', { session: false }),
  authorize('user'),
  ensureOwnCart('cid'),
  clearCart
);

export default router;
