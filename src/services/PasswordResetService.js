import crypto from 'crypto';
import bcrypt from 'bcrypt';
import { userRepository } from '../repositories/UserRepository.js';
import { passwordResetTokenRepository } from '../repositories/PasswordResetTokenRepository.js';
import { sendResetEmail } from '../utils/mailer.js';

export class PasswordResetService {
  async requestReset(email){
    const user = await userRepository.getByEmail(email);
    if (!user) return;
    const prev = await passwordResetTokenRepository.findValidByUser(user._id);
    if (prev) await passwordResetTokenRepository.markUsed(prev._id);
    const token = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
    await passwordResetTokenRepository.create({ user: user._id, tokenHash, expiresAt });
    await sendResetEmail({ to: user.email, token, uid: user._id.toString() });
  }

  async validateToken(uid, token){
    const h = crypto.createHash('sha256').update(token).digest('hex');
    const rec = await passwordResetTokenRepository.findByUserAndHash(uid, h);
    return !!rec;
  }

  async resetPassword(uid, token, newPassword){
    const h = crypto.createHash('sha256').update(token).digest('hex');
    const rec = await passwordResetTokenRepository.findByUserAndHash(uid, h);
    if (!rec) throw new Error('Token inválido o expirado');
    const user = await userRepository.getById(uid);
    if (!user) throw new Error('Usuario no existe');
    const same = await bcrypt.compare(newPassword, user.password);
    if (same) throw new Error('La nueva contraseña no puede ser igual a la anterior');
    const hash = await bcrypt.hash(newPassword, 10);
    await userRepository.updatePassword(uid, hash);
    await passwordResetTokenRepository.markUsed(rec._id);
  }
}
export const passwordResetService = new PasswordResetService();
