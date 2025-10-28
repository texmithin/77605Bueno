// src/controllers/sessions.controller.js
import passport from 'passport';
import User from '../models/User.js';
import Cart from '../models/Cart.js';
import { createHash, isValidPassword } from '../utils/hash.js';
import { signToken } from '../utils/jwt.js';
import { passwordResetService } from '../services/PasswordResetService.js';
import { userDTO } from '../dto/UserDTO.js';

const COOKIE_NAME = process.env.COOKIE_NAME || 'token';

// ---------------------- Registro ----------------------
export const register = async (req, res, next) => {
  try {
    const { first_name, last_name, email, age, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: 'Email ya registrado' });

   const cart = await Cart.create({ products: [] });
    const user = await User.create({
      first_name,
      last_name,
      email,
      age,
      password: createHash(password),
      cart: cart._id
    });

    res.status(201).json({ id: user._id });
  } catch (err) {
    next(err);
  }
};

// ---------------------- Login ----------------------
export const login = (req, res, next) => {
  passport.authenticate('login', { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ error: info?.message || 'Unauthorized' });

    const payload = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      name: `${user.first_name} ${user.last_name}`
    };
    const token = signToken(payload);

    res
      .cookie(COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: false, // pon true si usas HTTPS
        maxAge: 1000 * 60 * 60 * 24 * 2 // 2 días
      })
      .json({ token, user: payload });
  })(req, res, next);
};

// ---------------------- Sesión actual ----------------------
export const current = (req, res) => {
  res.json(userDTO(req.user));
};

// ---------------------- Logout ----------------------
export const logout = (req, res) => {
  res.clearCookie(COOKIE_NAME).json({ message: 'Logout ok' });
};

// ---------------------- Recuperación de contraseña ----------------------
// Paso 1: solicitar email para reset
export const forgotPassword = async (req, res, next) => {
  try {
    await passwordResetService.requestReset(req.body.email);
    res.json({ message: 'Si existe la cuenta, se envió un correo con instrucciones' });
  } catch (err) {
    next(err);
  }
};

// Paso 2: validar enlace recibido (token y uid)
export const validateResetToken = async (req, res, next) => {
  try {
    const { uid, token } = req.query;
    const valid = await passwordResetService.validateToken(uid, token);
    res.json({ valid });
  } catch (err) {
    next(err);
  }
};

// Paso 3: resetear la contraseña
export const resetPassword = async (req, res, next) => {
  try {
    const { uid, token, newPassword } = req.body;
    await passwordResetService.resetPassword(uid, token, newPassword);
    res.json({ message: 'Contraseña actualizada' });
  } catch (err) {
    next(err);
  }
};

