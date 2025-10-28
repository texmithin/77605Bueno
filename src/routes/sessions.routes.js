// src/routes/sessions.routes.js
import { Router } from 'express';
import { body } from 'express-validator';
import passport from 'passport';
import { validate } from '../middlewares/validate.middleware.js';
import { authJwt } from '../middlewares/auth.middleware.js';
import {
  register,
  login,
  logout,
  current,
  forgotPassword,
  validateResetToken,
  resetPassword
} from '../controllers/sessions.controller.js';

const router = Router();
router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.post('/forgot', forgotPassword);
router.get('/reset/validate', validateResetToken);
router.post('/reset/confirm', resetPassword);

router.post('/register',
  body('first_name').notEmpty(),
  body('last_name').notEmpty(),
  body('email').isEmail(),
  body('age').isInt({ min: 0 }),
  body('password').isLength({ min: 6 }),
  validate,
  register
);

router.post('/login',
  body('email').isEmail(),
  body('password').notEmpty(),
  validate,
  login
);

router.get('/current', authJwt, current);
router.post('/logout', logout);

export default router;
