import bcrypt from 'bcrypt';
import { userRepository } from '../repositories/UserRepository.js';
import { signAccess, signRefresh } from '../utils/jwt.js';
import { Cart } from '../models/Cart.js';

export class AuthService {
  async register({ first_name, last_name, email, age, password }) {
    const exist = await userRepository.getByEmail(email);
    if (exist) throw new Error('Email ya registrado');
    const hash = await bcrypt.hash(password, 10);
    const cart = await Cart.create({ products: [] });
    return userRepository.create({ first_name, last_name, email, age, password: hash, cart: cart._id });
  }

  async login({ email, password }) {
    const user = await userRepository.getByEmail(email);
    if (!user) throw new Error('Credenciales inválidas');
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new Error('Credenciales inválidas');
    const payload = { uid: user._id.toString(), role: user.role };
    return { accessToken: signAccess(payload), refreshToken: signRefresh(payload), user };
  }
}
export const authService = new AuthService();
