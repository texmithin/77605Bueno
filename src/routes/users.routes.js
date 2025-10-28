import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  listUsers, getUser, createUser, updateUser, deleteUser
} from '../controllers/users.controller.js';
import { authJwt, authorizeRoles } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';

const router = Router();

// Solo admin para CRUD completo de usuarios
router.get('/', authJwt, authorizeRoles('admin'), listUsers);

router.get('/:id',
  authJwt, authorizeRoles('admin'),
  param('id').isMongoId().withMessage('id inválido'),
  validate,
  getUser
);

router.post('/',
  authJwt, authorizeRoles('admin'),
  body('first_name').notEmpty(),
  body('last_name').notEmpty(),
  body('email').isEmail(),
  body('age').isInt({ min: 0 }),
  body('password').isLength({ min: 6 }),
  validate,
  createUser
);

router.put('/:id',
  authJwt, authorizeRoles('admin'),
  param('id').isMongoId(),
  body('email').optional().isEmail(),
  body('age').optional().isInt({ min: 0 }),
  validate,
  updateUser
);

router.delete('/:id',
  authJwt, authorizeRoles('admin'),
  param('id').isMongoId(),
  validate,
  deleteUser
);

export default router;
