// src/routes/purchase.routes.js
import { Router } from 'express';
import passport from 'passport';
import { authorize, ensureOwnCart } from '../middlewares/authorize.middleware.js';
import { purchaseCart } from '../controllers/purchase.controller.js';

const router = Router();

// Procesar compra de un carrito
router.post('/:cid/purchase',
  passport.authenticate('current', { session: false }),
  authorize('user'),
  ensureOwnCart('cid'),
  purchaseCart
);

export default router;
