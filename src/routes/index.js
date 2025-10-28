// src/routes/index.js
import { Router } from 'express';
import sessions from './sessions.routes.js';
import users from './users.routes.js';
import products from './products.routes.js';
import carts from './carts.routes.js';
import purchase from './purchase.routes.js';

const router = Router();
router.use('/sessions', sessions);
router.use('/users', users);
router.use('/products', products);
router.use('/carts', carts);
router.use('/carts', purchase); // /:cid/purchase


export default router;


