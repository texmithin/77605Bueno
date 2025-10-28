// src/routes/products.routes.js
import { Router } from 'express';
import passport from 'passport';
import { authorize } from '../middlewares/authorize.middleware.js';
import {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/products.controller.js';

const router = Router();

// Público
router.get('/', listProducts);
router.get('/:pid', getProduct);

// Protegidas para ADMIN
router.post('/',
  passport.authenticate('current', { session: false }),
  authorize('admin'),
  createProduct
);

router.put('/:pid',
  passport.authenticate('current', { session: false }),
  authorize('admin'),
  updateProduct
);

router.delete('/:pid',
  passport.authenticate('current', { session: false }),
  authorize('admin'),
  deleteProduct
);

export default router;

